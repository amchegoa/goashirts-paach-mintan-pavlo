import * as THREE from "three";
import { makeScooter, setTee } from "./models";

export class GarageView {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
  scooter: THREE.Group;
  private host: HTMLElement;

  constructor(host: HTMLElement, tee: string, helmet: string) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    host.appendChild(this.renderer.domElement);
    this.scene.background = new THREE.Color(0xffffff);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xbbbbbb, 1.1));
    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(3, 6, 4);
    this.scene.add(sun);
    this.scooter = makeScooter("GA 01", tee, helmet);
    this.scene.add(this.scooter);
    this.camera.position.set(1.55, 1.28, -3.15);
    this.camera.lookAt(0, 0.82, 0);
    this.resize();
  }

  setLook(tee: string, helmet: string) {
    this.scene.remove(this.scooter);
    this.scooter = makeScooter("GA 01", tee, helmet);
    this.scene.add(this.scooter);
    setTee(this.scooter, tee);
  }

  resize() {
    const width = this.host.clientWidth || 320;
    const height = this.host.clientHeight || 240;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  render(time: number) {
    this.scooter.rotation.y = Math.sin(time * 0.0007) * 0.4;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
