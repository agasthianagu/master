import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { SharedModule } from '../shared.module';
import { WhatsappFloatComponent } from './whatsapp-float.component';

describe('WhatsappFloatComponent', () => {
  let component: WhatsappFloatComponent;
  let fixture: ComponentFixture<WhatsappFloatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SharedModule, RouterTestingModule]
    });
    fixture = TestBed.createComponent(WhatsappFloatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
