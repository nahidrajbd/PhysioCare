import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { productFaqs } from '../data/faq';
import { buildProductLinks } from '../data/productLinks';

// Import product images
import img4ChannelTens from '../assets/Products/4-channel TENS (Transcutaneous Electrical Nerve Stimulation).jpg';
import img448khzRF from '../assets/Products/448kHz Radio Frequency (RF) Tecar Therapy machine.jpg';
import imgAcupuncturePen from '../assets/Products/Acupuncture pen.jpg';
import imgBalanceBall from '../assets/Products/Balance Ball 58cm.jpg';
import imgComfyTens from '../assets/Products/Comfy TENS Physiotherapy Machine.jpg';
import imgDigitalCervical from '../assets/Products/Digital cervical and lumbar traction machine.jpg';
import imgDumbbell1kg from '../assets/Products/Dumbbell 1kg.jpg';
import imgDumbbell3kg from '../assets/Products/Dumbbell 3 Kg.jpg';
import imgEV906 from '../assets/Products/EV-906 EMB DIGITAL TENSEMS.jpg';
import imgElectricBedSingle from '../assets/Products/Electric Physiotherapy Therapy Bed.jpg';
import imgElectricBeds from '../assets/Products/Electric physiotherapy therapy beds.jpg';
import imgElectronicAcupuncture from '../assets/Products/Electronic Acupuncture Stimulator machine.jpg';
import imgEvetorBike from '../assets/Products/Evetor EFIT-533F exercise bike.jpg';
import imgExerciseBand from '../assets/Products/Exercise Resistance Band  (Sports Band).jpg';
import imgFoldableBed from '../assets/Products/Foldable Physiotherapy Exercise Bed.jpg';
import imgFoldingPedal from '../assets/Products/Folding Pedal Exerciser.jpg';
import imgFullSpine from '../assets/Products/Full Spine  Anatomical  Model.jpg';
import imgHandJoint from '../assets/Products/Hand joint model.jpg';
import imgHydraulicStepper from '../assets/Products/Hydraulic home fitness stepper with a handle..jpg';
import imgInfraredController from '../assets/Products/Infrared Heat Lamp with Controller.jpg';
import imgInfraredStand275 from '../assets/Products/Infrared Stand 275W with Timer  & Regulator.jpg';
import imgKinesiologyTape from '../assets/Products/Kinesiology Sports Tape.jpg';
import imgKneeJoint from '../assets/Products/Knee Joint  Anatomy Model.jpg';
import imgLHCInterferential from '../assets/Products/LHC brand Digital Interferential Therapy machine.jpg';
import imgLHCTensMs from '../assets/Products/LHC-101 TENS + MS combination physiotherapy machine.jpg';
import imgManualBed from '../assets/Products/Manual Exercise Bed  (SS & MS Frame).jpg';
import imgMassageGun from '../assets/Products/Massage gun.jpg';
import imgMiniSkeleton from '../assets/Products/Mini Human Skeleton Model.jpg';
import imgMiniShockwave from '../assets/Products/Mini Shockwave Therapy Machine.jpg';
import imgMiniTens from '../assets/Products/Mini T.E.N.S. Two Channel physiotherapy machine. .jpg';
import imgMuscleStimulator from '../assets/Products/Muscle Stimulator-Dt (Model LNC-225).jpg';
import imgIRRBigStand from '../assets/Products/Non-Luminous Infrared (IRR) big stand.jpg';
import imgIRRSmall from '../assets/Products/Non-Luminous Infrared (IRR) small size.jpg';
import imgNonLuminousIRR from '../assets/Products/Non‑Luminous IRR Stand  (Infrared Therapy Stand).jpg';
import imgRehabRobotSingle from '../assets/Products/Rehabilitation Robot Glove  Single finger.jpg';
import imgRehabRobotSet from '../assets/Products/Rehabilitation Robot Glove set .jpg';
import imgRoboticHand from '../assets/Products/Robotic Hand Exercise Trainer.jpg';
import imgSonopowerDig003 from '../assets/Products/SONOPOWER-003 Digital Ultrasonic Therapy Machine.jpg';
import imgSonopowerDig004 from '../assets/Products/SONOPOWER-004 Digital Ultrasonic Therapy Machine .jpg';
import imgShockwaveMain from '../assets/Products/Shockwave Therapy Machine.jpg';
import imgShockwaveAlt from '../assets/Products/Shockwave therapy machine. jpg.jpg';
import imgShortwaveDiathermy from '../assets/Products/Shortwave Diathermy  Therapy Machine.jpg';
import imgShortwaveBulb from '../assets/Products/Shortwave Diathermy (SWD) Bulb 250 and 500Watt.jpg';
import imgShoulderJoint from '../assets/Products/Shoulder Joint Anatomy Model.jpg';
import imgShoulderJointAlt from '../assets/Products/Shoulder joint model.jpg';
import imgSonopower1mz from '../assets/Products/Sonopower therapy 1 Mz.jpg';
import imgSonopower13mz from '../assets/Products/Sonopower therapy 1 and 3 Mz.jpg';
import imgSpikyCushion from '../assets/Products/Spiky tactile balance cushion.jpg';
import imgGuaSha from '../assets/Products/Stainless Steel Gua Sha Scraping Massage Tool Set.jpg';
import imgStimpower from '../assets/Products/Stimpower.jpg';
import imgTaiwanTens from '../assets/Products/Taiwan Tens Machine EV-906.jpg';
import imgTansPinPad from '../assets/Products/Tans machine pin pad.jpg';
import imgUltrasound from '../assets/Products/Ultrasound Therapy Machine.jpg';
import imgWeightCuff from '../assets/Products/Weight Cuff (Ankle_Wrist Weight).jpg';
import imgAcupunctureNeedle from '../assets/Products/acupuncture needle.jpg';
import imgAnatomicalSkeleton from '../assets/Products/anatomical human skeleton with nerve model.jpg';
import imgAnkleJoint from '../assets/Products/ankle joint model.jpg';
import imgBallisticESWT from '../assets/Products/ballistic Extracorporeal Shock Wave Therapy (ESWT) machine.jpg';
import imgCervicalSpine from '../assets/Products/cervical spine anatomical models.jpg';
import imgDumbbell2kg from '../assets/Products/dumbbell 2 Kg.jpg';
import imgDumbbell5kg from '../assets/Products/dumbbell 5kg.jpg';
import imgHerniaDiscal from '../assets/Products/hernia discal model.jpg';
import imgInfraredLampStand from '../assets/Products/infrared heat therapy lamp with stand 275watt.jpg';
import imgLumbarSpine from '../assets/Products/lumbar spine anatomy mode.jpg';
import imgPatientBed from '../assets/Products/patient examination bed.jpg';
import imgPelvisSpine from '../assets/Products/pelvis spine model.jpg';
import imgPenutBall from '../assets/Products/penut ball.jpg';
import imgPulseCold from '../assets/Products/pulse cold compression therapy machine.jpg';
import imgRTMS from '../assets/Products/rTMS Brain  Therapy Machine.jpg';
import imgPdf97 from '../assets/Products/097 - FisioBoxRadialShockwaveTherapy (RSWT).webp';
import imgPdf123 from '../assets/Products/123 - Chiropetric Bed Electric.webp';
import imgPdf124 from '../assets/Products/124 - PMST.webp';
import imgPdf95 from '../assets/Products/095 - Advanced Focused Shockwave Therapy (ESWT).webp';
import imgPdf96 from '../assets/Products/096 - AdvancedHigh-IntensityLaser Therapy(HILT).webp';
import imgPdf101 from '../assets/Products/101 - Advanced Focused Shockwave Therapy (ESWT).webp';
import imgPdf98 from '../assets/Products/098 - TECAR PRO MAXTECAR(RET CET)Therapy&Electrotherapy(TENS IFC).webp';
import imgPdf83 from '../assets/Products/Intelect Puls.webp';
import imgPdf84 from '../assets/Products/084 - Piezonia PZO- G1.webp';
import imgPdf100 from '../assets/Products/100 - PMST LOOP PRO MAX GÇô High- Energy Pulsed Electromagnetic Field (PEMF) System.webp';
import imgPdf99 from '../assets/Products/099 - Advanced Focused Shockwave Therapy (ESWT).webp';
import imgPdf144 from '../assets/Products/144 - PMST And Laser.webp';
import imgPdf125 from '../assets/Products/125 - SWD 500.webp';
import imgPdf107 from '../assets/Products/107 - PortableMulti-FunctionalDiagnostic Therapy Workstation.webp';
import imgPdf34 from '../assets/Products/034 - Electrowave-500 (Shortwave Diathermy - SWD).webp';
import imgPdf36 from '../assets/Products/036 - 5 0 0 - w a t t model manufactured by LHC Medical System.webp';
import imgPdf46 from '../assets/Products/046 - professional radial pneumatic shockwave therapy machine.webp';
import imgPdf103 from '../assets/Products/103 - LHC-5000DX PHYSIO LASER THERAPY GÇô Low- Level Laser Therapy (LLLT) System.webp';
import imgPdf23 from '../assets/Products/023 - AUTOTRAC.500 Digital.Traction Machine.webp';
import imgPdf21 from '../assets/Products/021 - LHC-800 Auto Traction Lumber.webp';
import imgPdf91 from '../assets/Products/091 - FITWAY FW1000T Motorized Treadmill ,.webp';
import imgPdf129 from '../assets/Products/129 - 6 - C h a n n e l T.E.N.S.webp';
import imgPdf24 from '../assets/Products/024 - Meditech India Digital Cervical And.Lummar Traction.webp';
import imgPdf104 from '../assets/Products/104 - Premium Continuous Passive Motion (CPM) GÇô Advanced Knee & Hip Rehabilitation System.webp';
import imgPdf133 from '../assets/Products/133 - 5-in-1 Combination Therapy Physiotherapy Machine.webp';
import imgPdf130 from '../assets/Products/130 - 4-in-1CombinationTherapy Unit.webp';
import imgPdf143 from '../assets/Products/143 - Quadriceps chair.webp';
import imgPdf85 from '../assets/Products/085 - IFT+TENS+MS (LHC).webp';
import imgPdf9 from '../assets/Products/009 - Traction Bed.webp';
import imgPdf102 from '../assets/Products/102 - Tolly.webp';
import imgPdf4 from '../assets/Products/004 - Patient Bed 1-function.webp';
import imgPdf92 from '../assets/Products/092 - Device trolley Made in china 1 14,000.webp';
import imgPdf11 from '../assets/Products/011 - Patient Bed.webp';
import imgPdf106 from '../assets/Products/106 - Premium PhysicalTherapyTrainingStairs with Ramp(Corner Setup).webp';
import imgPdf105 from '../assets/Products/105 - PremiumWall-MountedShoulder Wheel GÇôAdvancedUpperLimbRehabilitationSystem.webp';
import imgPdf108 from '../assets/Products/108 - This portable clinics support trolley.webp';
import imgPdf86 from '../assets/Products/086 - Electric Mini Exercise Bike.webp';
import imgPdf146 from '../assets/Products/146 - Hijama Chair.webp';
import imgPdf121 from '../assets/Products/121 - X Ray view Box.webp';
import imgPdf127 from '../assets/Products/127 - Digital Deep Heat Therapy Machine.webp';
import imgPdf134 from '../assets/Products/134 - Wheelchair.webp';
import imgPdf58 from '../assets/Products/058 - Phoenix A2 Pro Athlete massage gun.webp';
import imgPdf60 from '../assets/Products/BA05 24V Massage Gun Deep Tissue Relaxes Muscle for Full Body Percussion Fascia.webp';
import imgPdf126 from '../assets/Products/126 - Item 126.webp';
import imgPdf115 from '../assets/Products/115 - BedsideCabinet.webp';
import imgPdf136 from '../assets/Products/136 - Omron Original Digital Blood Pressure Machine HEM 7120.webp';
import imgPdf59 from '../assets/Products/059 - 12 V Massage Gun.webp';
import imgPdf113 from '../assets/Products/113 - Three Stepclinics supporttrolley.webp';
import imgPdf114 from '../assets/Products/114 - Trolly 2 Step S.S.webp';
import imgPdf118 from '../assets/Products/118 - Rossmax Z1 Digital Blood Pressure Monitor.webp';
import imgPdf135 from '../assets/Products/135 - Double Head Massager GÇô Black.webp';
import imgPdf116 from '../assets/Products/116 - Jumper PulseOximete.webp';
import imgPdf120 from '../assets/Products/120 - PHILIPS IRR BLUB.webp';
import imgPdf122 from '../assets/Products/122 - Body weight machine.webp';
import imgPdf88 from '../assets/Products/088 - Foam Roller Country of Origin China 1 1,200.webp';
import imgPdf111 from '../assets/Products/111 - Medical Oxygen Regulator with Flow Meter.webp';
import imgPdf119 from '../assets/Products/119 - Hijama set cuppingset MassageCupping Drycupping set 12pcs.webp';
import imgPdf50 from '../assets/Products/050 - Physique Gym Ball.webp';
import imgPdf117 from '../assets/Products/117 - Baby FingertipPulse Oximeter.webp';
import imgPdf142 from '../assets/Products/142 - SAMSON GelExercise Ball GÇôRound Shape.webp';
import imgPdf138 from '../assets/Products/138 - Wooden Foot Massager Dual Sided Roller.webp';
import imgPdf140 from '../assets/Products/140 - Foot Massager Roller.webp';
import imgPdf137 from '../assets/Products/137 - Pully1250.webp';
import imgPdf141 from '../assets/Products/141 - TYNOR Thera Band.webp';
import imgPdf51 from '../assets/Products/051 - Dumbbell 0.5 kg.webp';
import imgPdf139 from '../assets/Products/139 - Acu Wooden Hand Roller.webp';
import imgPdf112 from '../assets/Products/112 - Nebulizer Mask (Adult).webp';
import imgPdf35 from '../assets/Products/035 - Advanced Shortwave Diathermy (SWD) GÇô 500W Continuous & Pulsed Therapy.webp';
import imgPdf89 from '../assets/Products/089 - Wax Bath Machine 10L 100% SS Body.webp';
import imgPdf90 from '../assets/Products/090 - Wax Bath Machine 14L 100% SS Body.webp';
import imgPdf93 from '../assets/Products/093 - Aesthetic equipment trolley.webp';
import imgPdf94 from '../assets/Products/094 - D u a l - t i e r adjustable device trolley.webp';
import imgPdf109 from '../assets/Products/109 - ECG Machine(6 Channel).webp';
import imgPdf110 from '../assets/Products/110 - CPR Model.webp';
import imgPdf128 from '../assets/Products/128 - Laser Therapy Unit.webp';
import imgPdf131 from '../assets/Products/131 - LHC-107 Digital Ultrasonic Therapy Machine.webp';
import imgPdf132 from '../assets/Products/132 - Microprocessor- Based 4-Channel TENS Automode + Ultrasonic Combination Therapy Machine.webp';
import imgSkel1 from '../assets/Products/001 - Dental Model Practice Typodont Teeth Model.webp';
import imgSkel2 from '../assets/Products/002 - Evodent Ideal Dental Model, For Patient Education – Full Mouth Demonstration.webp';
import imgSkel3 from '../assets/Products/003 - Baby Teeth Model.webp';
import imgSkel4 from '../assets/Products/004 - A-105186, Urinary System Axis Scientific.webp';
import imgSkel5 from '../assets/Products/005 - anatomical model of human liver.webp';
import imgSkel6 from '../assets/Products/006 - Human Duodenum Model.webp';
import imgSkel7 from '../assets/Products/007 - Eye Model - Eye Model, Anatomy Model.webp';
import imgSkel8 from '../assets/Products/008 - Ear Anatomical Model.webp';
import imgSkel9 from '../assets/Products/009 - Human Nasal Cavity,Oral Cavity,Throat and Pharynx Study Teaching Model,Normal.webp';
import imgSkel10 from '../assets/Products/010 - Human knee joint model with knee ligaments.webp';
import imgSkel11 from '../assets/Products/011 - Hand and wrist skeleton model.webp';
import imgSkel12 from '../assets/Products/012 - Foot bone model.webp';
import imgSkel13 from '../assets/Products/013 - Anatomical hip model Life-size.webp';
import imgSkel14 from '../assets/Products/014 - Hand Joint Anatomical Skeleton Model Human Anatomy Study Tool.webp';
import imgSkel15 from '../assets/Products/015 - Humon Foot Bone.webp';
import imgSkel16 from '../assets/Products/016 - Life-Size Human Lumbar Vertebrae Anatomy Model.webp';
import imgSkel17 from '../assets/Products/017 - Colorectal Lesion Model Human Colon Snake Large Intestine Pathological Diseases.webp';
import imgSkel18 from '../assets/Products/018 - Lumbar Disc Model, Human Spine Pathological Lumbar Spine Model with Base, 3.webp';
import imgSkel19 from '../assets/Products/019 - Human Digestive System Model Stomach Anatomy Large Intestine Cecum.webp';
import imgSkel20 from '../assets/Products/020 - human teeth anatomical model.webp';
import imgSkel21 from '../assets/Products/021 - Human Kidney Anatomical Model - Medical Anatomical Kidney Model - Human Organ.webp';
import imgSkel22 from '../assets/Products/022 - Anatomy Model for Medical Education Human Stomach Model Gastric Anatomy Model.webp';
import imgSkel23 from '../assets/Products/023 - Organ Model Human Organ Model Simulation Liver Organ Pathology Model Removable.webp';
import imgSkel24 from '../assets/Products/024 - Uterine Model, Anatomical Scientific Model of Female Internal and External.webp';
import imgSkel25 from '../assets/Products/025 - Nasal Cavity Throat Anatomy Model Simulation Oral Cavity Anatomical Model.webp';
import imgSkel26 from '../assets/Products/026 - Human Pathological Lung Model Simulation Respiratory System Model Pathology.webp';
import imgSkel27 from '../assets/Products/027 - Endodontic Study Model.webp';
import imgSkel28 from '../assets/Products/028 - anatomical model of a human brain with pathologies.webp';
import imgSkel29 from '../assets/Products/029 - Pelvic Model 5-Section Human Lumbar Spine with Pelvic Leg Bone Model PVC.webp';
import imgSkel30 from '../assets/Products/030 - Human Uterus and Ovary Model, Female Reproductive Organ Model, Shows Uterus.webp';
import imgSkel31 from '../assets/Products/031 - Human Female Pelvis Anatomical Model.webp';
import imgSkel32 from '../assets/Products/032 - anatomical model of a human female pelvis during the 9th month of pregnancy.webp';
import imgNew179 from '../assets/Products/xft-2003d-plus-semg-biofeedback-fes-system.webp';
import imgNew180 from '../assets/Products/xft-2003j-emg-biofeedback-fes-machine.webp';
import imgNew181 from '../assets/Products/xft-2003k-semg-biofeedback-fes.webp';
import imgNew182 from '../assets/Products/xft-2002-pelvic-muscle-exerciser.webp';
import imgNew183 from '../assets/Products/xft-0010ck-pelvic-muscle-trainer.webp';
import imgNew184 from '../assets/Products/xft-0010ea-pelvic-muscle-trainer.webp';
import imgNew185 from '../assets/Products/xft-2003ea-h2-hand-rehab-system.webp';
import imgNew186 from '../assets/Products/xft-2005a-robotic-hand-gloves-with-emg-biofeedback.webp';
import imgNew187 from '../assets/Products/xft-2003e-h1-hand-rehab-system.webp';
import imgNew188 from '../assets/Products/xft-2001f-g5-foot-drop-system-for-children.webp';
import imgNew189 from '../assets/Products/xft-2001e-g4-foot-drop-system.webp';
import imgNew190 from '../assets/Products/aukewel-ak-bd19-tens-laser-ultrasound-massager-machine.webp';
import imgNew191 from '../assets/Products/miracleq-electro-magnetic-therapy-machine-pemf.webp';
import imgNew192 from '../assets/Products/deep-muscle-stimulator-physiotherapy-machine-dms.webp';
import imgNew193 from '../assets/Products/tista-tens-ak-d1-muscle-stimulator-tista-tens-therapy-machine.webp';
import imgNew194 from '../assets/Products/mums-to-be-maternity-tens-machine-for-women-natural-pain-relief.webp';
import imgNew195 from '../assets/Products/ozone-therapy-machine-moa0-6-ad.webp';
import imgNew196 from '../assets/Products/smart-tecar-therapy-machine.webp';
import imgNew197 from '../assets/Products/ultra-shortwave-diathermy-therapy-machine-xy-wgcdb-i-with-trolly.webp';
import imgNew198 from '../assets/Products/portable-body-massage-gun-mn-01-mini-physio-gun.webp';
import imgNew199 from '../assets/Products/best-body-massager-gun-jmq-01-physio-gun.webp';
import imgNew200 from '../assets/Products/konix-ultrasonography-gel-250ml.webp';
import imgNew201 from '../assets/Products/array-piezo-plus-focused-shockwave-therapy-machine.webp';
import imgNew202 from '../assets/Products/array-piezo-extracorporeal-shockwave-machine-focus-plus-radial.webp';
import imgNew203 from '../assets/Products/superstar-plus-shockwave-therapy-machine-linear-plus-focus.webp';
import imgNew204 from '../assets/Products/acupuncture-points-3d-model-educational-female-acupuncture-point-model.webp';
import imgNew205 from '../assets/Products/male-acupuncture-model-educational-acupuncture-point-model.webp';
import imgNew206 from '../assets/Products/acupuncture-machine-for-home-use.webp';
import imgNew207 from '../assets/Products/acupuncture-stimulator-machine-kwd-808-iii-8-channels-with-digital-readout.webp';
import imgNew208 from '../assets/Products/home-ozone-therapy-machine.webp';
import imgNew209 from '../assets/Products/portable-ozone-therapy-machine-mop0-3-ad.webp';
import imgNew210 from '../assets/Products/high-energy-pain-relief-electromagnetic-pmst-neo-physiotherapy-machine.webp';
import imgNew211 from '../assets/Products/neuromuscular-electrical-stimulator-device.webp';
import imgNew212 from '../assets/Products/o3-ozone-therapy-equipment.webp';
import imgNew213 from '../assets/Products/ozone-therapy-treatment-kit.webp';
import imgNew214 from '../assets/Products/portable-pmst-4-physio-magneto-therapy-machine-for-low-back-pain-relief.webp';
import imgNew215 from '../assets/Products/biofeedback-pelvic-muscle-trainer.webp';
import imgNew216 from '../assets/Products/hospital-using-ozone-therapy-device.webp';
import imgNew217 from '../assets/Products/mini-ozone-generator-with-ozone-destructor-machine.webp';
import imgNew218 from '../assets/Products/home-use-shockwave-therapy-device-for-ed-knee-joint-pain.webp';
import imgNew219 from '../assets/Products/shockwave-ultrasound-therapy-machine.webp';
import imgNew220 from '../assets/Products/tecar-ultrasound-shockwave-therapy-machine.webp';
import imgNew221 from '../assets/Products/modified-shortwave-therapy-cet-ret-machine.webp';
import imgNew222 from '../assets/Products/neuromuscular-electrical-stimulation-interferential-current-therapy-device.webp';
import imgNew223 from '../assets/Products/microwave-diathermy-therapy-machine.webp';
import imgNew224 from '../assets/Products/dual-head-microwave-therapy-machine-in-m250d.webp';
import imgNew225 from '../assets/Products/single-head-microwave-therapy-machine-in-m250s.webp';
import imgNew226 from '../assets/Products/high-intensity-laserconn-30w-class-4-laser-therapy-for-pain-relief.webp';
import imgNew227 from '../assets/Products/jumper-tens-therapy-device-jpd-es210.webp';
import imgNew228 from '../assets/Products/electromagnetic-shockwave-machine-transcranial-magnetic-stimulation-equipment.webp';
import imgNew229 from '../assets/Products/pelvic-floor-chair-therapy-strengthen-inner-muscles-jonte-hip.webp';
import imgNew230 from '../assets/Products/ultra-power-ultrasound-therapy-device.webp';
import imgNew231 from '../assets/Products/paraffin-wax-paraffin-wax-for-pain-management.webp';
import imgNew232 from '../assets/Products/neuromuscular-electrical-stimulation-device-ems.webp';
import imgNew233 from '../assets/Products/best-quality-physical-infrared-bulb-lamp-irr-200w.webp';
import imgNew234 from '../assets/Products/foot-drop-fes-stimulator-xft-2001d.webp';
import imgNew235 from '../assets/Products/ultrasound-gel-ultrasonic-gel.webp';
import imgNew236 from '../assets/Products/vacuum-assisted-closure-vac-therapy-device.webp';
import imgNew237 from '../assets/Products/vaginal-probe-for-incontinence-stimulator-tens-ems.webp';
import imgNew238 from '../assets/Products/800w-professional-diode-laser-hair-removal-machine.webp';
import imgNew239 from '../assets/Products/co2-fractional-laser-for-skin-resurfacing-anti-aging-treatment.webp';
import imgNew240 from '../assets/Products/cervical-traction-ct-850.webp';
import imgNew241 from '../assets/Products/smart-tecar-deep-tissue-therapy-machine.webp';
import imgNew242 from '../assets/Products/extracorporeal-shockwave-therapy-double-head.webp';
import imgNew243 from '../assets/Products/leg-traction-brace-tynor-leg-traction.webp';
import imgNew244 from '../assets/Products/foot-massage-machine.webp';
import imgNew245 from '../assets/Products/best-electrolysis-laser-hair-removal-machine-for-commercial-use-safe-and-permanent-solutio.webp';
import imgNew246 from '../assets/Products/cervical-neck-traction-device.webp';
import imgNew247 from '../assets/Products/electric-infrared-heating-knee-brace-knee-joint-pain-treatment-at-home.webp';
import imgNew248 from '../assets/Products/red-light-therapy-machine-r96-price.webp';
import imgNew249 from '../assets/Products/digital-therapy-machine-st-688-price.webp';
import imgNew250 from '../assets/Products/shoulder-brace-for-rotator-cuff.webp';
import imgNew251 from '../assets/Products/shoulder-brace-for-tendonitis.webp';
import imgNew252 from '../assets/Products/shoulder-brace-bursitis.webp';
import imgNew253 from '../assets/Products/3-in-1-multifunctional-focused-shockwave-therapy-machine.webp';
import imgNew254 from '../assets/Products/estw-shockwave-therapy-machine-for-ed-physical-therapy.webp';
import imgNew255 from '../assets/Products/compression-shoulder-brace-sports.webp';
import imgNew256 from '../assets/Products/best-ice-pack-for-knee-pain.webp';
import imgNew257 from '../assets/Products/wrap-around-ice-pack-for-knee.webp';
import imgNew258 from '../assets/Products/cold-compression-therapy-system-for-thigh-and-leg.webp';
import imgNew259 from '../assets/Products/cold-compression-therapy-system-for-neck.webp';
import imgNew260 from '../assets/Products/cold-compression-therapy-system-for-head.webp';
import imgNew261 from '../assets/Products/cold-compression-therapy-system-for-ankle.webp';
import imgNew262 from '../assets/Products/cold-compression-therapy-system-for-back.webp';
import imgNew263 from '../assets/Products/cold-compression-therapy-system-for-hand.webp';
import imgNew264 from '../assets/Products/cold-compression-therapy-system-for-elbow.webp';
import imgNew265 from '../assets/Products/cold-compression-therapy-system-for-shoulder.webp';
import imgNew266 from '../assets/Products/cold-compression-therapy-system-for-knee.webp';
import imgNew267 from '../assets/Products/portable-cryotherapy-machine-cost-full-body-joint.webp';
import imgNew268 from '../assets/Products/cryotherapy-machine-for-knee.webp';
import imgNew269 from '../assets/Products/cryotherapy-machine-for-home.webp';
import imgNew270 from '../assets/Products/electric-massager-machine-for-lower-back-pain-deep-tissue-handheld-percussion-massager.webp';
import imgNew271 from '../assets/Products/body-massager-vibration-machine-deep-tissue-percussion-and-body-muscle-massager.webp';
import imgNew272 from '../assets/Products/vibrating-body-massager-with-led-lighting-massage-machine-for-full-body-pain-relief-and-re.webp';
import imgNew273 from '../assets/Products/tens-unit-electrode-lead-wires-pin-type-cable-1-set-1-pair.webp';
import imgNew274 from '../assets/Products/handheld-body-massager.webp';
import imgNew275 from '../assets/Products/dolphin-infrared-body-massager.webp';
import imgNew276 from '../assets/Products/digital-therapy-machine-high-quality-and-efficient-product-physiotherapy-equipment.webp';
import imgNew277 from '../assets/Products/permanent-laser-hair-removal-machine-white-permanent-and-premium-quality.webp';
import imgNew278 from '../assets/Products/9-volt-rechargeable-battery-sony-rechargeable-battery.webp';
import imgNew279 from '../assets/Products/vacuum-assisted-closure-vac-vac-therapy-device.webp';
import imgNew280 from '../assets/Products/portable-cervical-traction-tynor-cervical-traction-sleeping.webp';
import imgNew281 from '../assets/Products/tynor-g-26-cervical-traction-device-tynor-cervical-traction-sitting.webp';
import imgNew282 from '../assets/Products/paraffin-wax-for-wax-machine-paraffin-wax-bath-treatment-price.webp';
import imgNew283 from '../assets/Products/ift-plus-facial-stimulator-for-bell-s-palsy.webp';
import imgNew284 from '../assets/Products/ultrasound-gel-for-cavitation-machine-price-in-bangladesh.webp';
import imgNew285 from '../assets/Products/tens-plus-ems-electric-muscle-stimulator-rechargeable-taiwan-physiotherapy-equipment.webp';
import imgNew286 from '../assets/Products/philips-infrared-light-therapy-lamp-best-for-muscles-and-joint-pain-relief-treatment.webp';
import imgNew287 from '../assets/Products/tynor-pelvic-traction-kit-with-weight-bag.webp';
import imgNew288 from '../assets/Products/stabilizer-pressure-biofeedback.webp';
import imgNew289 from '../assets/Products/computerized-wall-mounted-traction-unit.webp';
import imgNew290 from '../assets/Products/portable-neck-traction-portable-cervical-neck-traction-system.webp';
import imgNew291 from '../assets/Products/high-quality-yoga-gym-ball-spike-yoga-ball-spike-at-lowest-price-in-bd.webp';
import imgNew292 from '../assets/Products/goniometer-set-6-pcs-plastic-ruler-with-lather-case.webp';
import imgNew293 from '../assets/Products/prostate-treatment-in-bd-device-for-prostatiti-prostatic-hyperplasia-seminal-vesiculitis.webp';
import imgNew294 from '../assets/Products/portable-mini-traction-electric-auto-pump-lumbar-traction.webp';
import imgNew295 from '../assets/Products/body-sport-medicine-ball-bd-made-by-solid-rubber-core-exercise-weight-ball-for-balancing.webp';
import imgNew296 from '../assets/Products/physical-therapy-balance-disc-seat-balance-cushion-for-core-inflatable-stability-balance-e.webp';
import imgNew297 from '../assets/Products/laser-therapy-watch-for-normal-blood-pressure-control-high-blood-pressure-diabetes.webp';
import imgNew298 from '../assets/Products/sports-elbow-brace-elbow-support.webp';
import imgNew299 from '../assets/Products/pelvic-floor-muscles-exerciser-incontinence-stimulator-for-men-and-women.webp';
import imgNew300 from '../assets/Products/pelvic-stimulator-device-fda-approved-to-control-a-leaky-bladder.webp';
import imgNew301 from '../assets/Products/portable-cervical-traction-unit-for-traction-therapy-made-in-taiwan.webp';
import imgNew302 from '../assets/Products/toenail-laser-therapy-nail-fungus-treatment-machine-take-care-of-your-nail-at-home.webp';
import imgNew303 from '../assets/Products/3-in-1-electronic-acupuncture-pen-3-heads.webp';
import imgNew304 from '../assets/Products/tens-socks-for-peripheral-neuropathy-conductive-socks-for-tens-ems.webp';
import imgNew305 from '../assets/Products/prostate-treatment-device-for-man-to-treat-enlarged-prostate.webp';
import imgNew306 from '../assets/Products/digital-hand-dynamometer-grip-strength-measurement-meter.webp';
import imgNew307 from '../assets/Products/hydrocollator-stationary-mobile-heating-unit-with-6-standard.webp';
import imgNew308 from '../assets/Products/tropical-stimulator-machine-tens-plus-ems-plus-ift-em-9000.webp';
import imgNew309 from '../assets/Products/shockwave-therapy-machine-focus-plus-redial-physiotherapy-machine-in-bangladesh.webp';
import imgNew310 from '../assets/Products/ems-physiotherapy-device-electronic-muscle-stimulator-stroke-rehab-therapy.webp';
import imgNew311 from '../assets/Products/medical-diagnostic-reflex-hammer-kit-5-pcs-in-a-set.webp';
import imgNew312 from '../assets/Products/ozone-therapy-machine-for-back-pain-patient.webp';
import imgNew313 from '../assets/Products/tens-plus-ems-therapy-machine-ev-806a-taiwan.webp';
import imgNew314 from '../assets/Products/best-foot-drop-treatment-in-bd-functional-electrical-stimulation.webp';
import imgNew315 from '../assets/Products/shockwave-therapy-machine-for-ed-treatment-for-ed-improvement-of-blood-circulation-bone.webp';
import imgNew316 from '../assets/Products/kegel-vaginal-balls.webp';
import imgNew317 from '../assets/Products/kegel-exercise-kit-doctor-s-recommended-pelvic-floor-muscle-exerciser.webp';
import imgNew318 from '../assets/Products/tynor-silicone-gel-heel-cushion-m-size.webp';
import imgNew319 from '../assets/Products/pelvic-pain-home-treatment-for-female-muscle-stimulator-vaginal.webp';
import imgNew320 from '../assets/Products/corner-chair-child-corner-chair-for-child.webp';
import imgNew321 from '../assets/Products/spike-gym-ball-physio-ball.webp';
import imgNew322 from '../assets/Products/tynor-oac-lumbo-tynor-oac-lumbo-sacral-support-l02.webp';
import imgNew323 from '../assets/Products/tynor-cool-pack-h11.webp';
import imgNew324 from '../assets/Products/tynor-cervical-pillow-regular-b08.webp';
import imgNew325 from '../assets/Products/tynor-back-rest-full-i46.webp';
import imgNew326 from '../assets/Products/tynor-anklet-comfeel-d25.webp';
import imgNew327 from '../assets/Products/tynor-ankle-support-neoprene-j12.webp';
import imgNew328 from '../assets/Products/tynor-cure-abdominal-support-l-size.webp';
import imgNew329 from '../assets/Products/tynor-knee-cap-pair-relieves-pain-support-uniform-compression.webp';
import imgNew330 from '../assets/Products/tynor-soft-cervical-collar-b-01-firm-density.webp';
import imgNew331 from '../assets/Products/buy-pouch-arm-buy-pouch-arm-sling-tropical-belt.webp';
import imgNew332 from '../assets/Products/tynor-universal.webp';
import imgNew333 from '../assets/Products/tynor-wrist-splint.webp';
import imgNew334 from '../assets/Products/tynor-knee-immobilizer-d-11.webp';
import imgNew335 from '../assets/Products/tynor-knee-support.webp';
import imgNew336 from '../assets/Products/tynor-taylor-s-brace-short.webp';
import imgNew337 from '../assets/Products/tynor-contoured-support-tynor-contoured-l-s-support-belt-a-07.webp';
import imgNew338 from '../assets/Products/tynor-ortho-heating-pad.webp';
import imgNew339 from '../assets/Products/relax-tone-spin-body-massager.webp';
import imgNew340 from '../assets/Products/sdz-ii-acupuncture-needle-stimulator-6-channel.webp';
import imgNew341 from '../assets/Products/tens-ems-ware-tens-ems-ware.webp';
import imgNew342 from '../assets/Products/mini-massager.webp';
import imgNew343 from '../assets/Products/multi-functional-laser-therapy-unit.webp';
import imgNew344 from '../assets/Products/mini-tens-plus-ms-combo.webp';
import imgNew345 from '../assets/Products/tensust-tens-plus-ust-combo.webp';
import imgNew346 from '../assets/Products/mini-mucle-stimulator-ms-est.webp';
import imgNew347 from '../assets/Products/all-laser-ift-tens-ms-ust-deep-heat.webp';
import imgNew348 from '../assets/Products/swd-300w-portable.webp';
import imgNew349 from '../assets/Products/portable-tens.webp';

export const products = [
    {
        id: 1,
        name: "Shockwave Therapy Machine",
        price: 150000,
        description: "Professional ESWT shockwave unit for non-invasive treatment of plantar fasciitis, tendinopathy, and chronic musculoskeletal pain, enhancing blood flow and tissue regeneration.",
        image: imgShockwaveMain
    },
    {
        id: 2,
        name: "448kHz Radio Frequency (RF) Tecar Therapy Machine",
        price: 45000,
        description: "Advanced Tecar therapy device using 448kHz radiofrequency to deliver deep tissue heating, accelerating cellular repair, reducing inflammation, and relieving chronic pain with precision.",
        image: img448khzRF
    },
    {
        id: 3,
        name: "4-Channel TENS (Transcutaneous Electrical Nerve Stimulation)",
        price: 20000,
        description: "Four-channel TENS unit delivering targeted electrical pulses to block pain signals and stimulate endorphin release, ideal for chronic pain, post-surgical rehab, and neuromuscular conditions.",
        image: img4ChannelTens
    },
    {
        id: 4,
        name: "Electric Physiotherapy Therapy Beds",
        price: 155000,
        description: "Electrically adjustable multi-section therapy beds with motorised height and tilt functions, designed for clinical treatment, patient comfort, and easy therapist access.",
        image: imgElectricBeds
    },
    {
        id: 5,
        name: "Taiwan Tens Machine EV‑906",
        price: 4500,
        description: "High-performance TENS/EMS combination unit from Taiwan with multiple preset programs for pain management, muscle stimulation, and post-injury rehabilitation therapy.",
        image: imgTaiwanTens
    },
    {
        id: 6,
        name: "Shoulder Joint Anatomy Model",
        price: 2700,
        description: "Anatomical shoulder model displaying humerus, scapula, clavicle, and key ligaments, ideal for explaining rotator cuff injuries, dislocations, and rehabilitation plans to patients.",
        image: imgShoulderJoint
    },
    {
        id: 7,
        name: "Acupuncture Pen",
        price: 5000,
        description: "Electronic acupuncture pen that delivers gentle electrical stimulation to acupuncture points, offering a needle-free approach to pain relief, relaxation, and energy flow improvement.",
        image: imgAcupuncturePen
    },
    {
        id: 8,
        name: "Balance Ball 58cm",
        price: 3500,
        description: "Anti-burst exercise ball used for core strengthening, balance training, posture improvement, and active sitting, suitable for physiotherapy, fitness, and rehabilitation programs.",
        image: imgBalanceBall
    },
    {
        id: 9,
        name: "Comfy TENS Physiotherapy Machine",
        price: 4200,
        description: "User-friendly TENS unit designed for comfortable home and clinical use, offering adjustable stimulation modes to effectively manage acute and chronic pain conditions.",
        image: imgComfyTens
    },
    {
        id: 10,
        name: "Digital Cervical and Lumbar Traction Machine",
        price: 25000,
        description: "Motorised traction device for cervical and lumbar spine decompression, reducing nerve compression, disc herniation pain, and stiffness through controlled mechanical stretching.",
        image: imgDigitalCervical
    },
    {
        id: 11,
        name: "Dumbbell 1kg",
        price: 350,
        description: "Lightweight 1kg dumbbell with ergonomic grip, suitable for early-stage physiotherapy exercises, wrist strengthening, and upper limb rehabilitation protocols.",
        image: imgDumbbell1kg
    },
    {
        id: 12,
        name: "Dumbbell 3kg",
        price: 1050,
        description: "Medium-weight 3kg dumbbell for progressive resistance training, muscle strengthening, and upper body rehabilitation during physiotherapy sessions.",
        image: imgDumbbell3kg
    },
    {
        id: 13,
        name: "EV-906 EMB Digital TENS/EMS",
        description: "Advanced digital TENS/EMS combination device with EMG biofeedback capability, helping patients perform targeted muscle re-education and pain relief exercises with real-time feedback.",
        image: imgEV906
    },
    {
        id: 14,
        name: "Electric Physiotherapy Therapy Bed",
        price: 11000,
        description: "Single-section electric therapy bed with motorised height adjustment, providing a stable and comfortable treatment surface for manual therapy and physiotherapy procedures.",
        image: imgElectricBedSingle
    },
    {
        id: 15,
        name: "Electronic Acupuncture Stimulator Machine",
        price: 7000,
        description: "Multi-channel electronic acupuncture stimulator that applies precise electrical impulses to acupuncture and trigger points, promoting pain relief and muscle relaxation.",
        image: imgElectronicAcupuncture
    },
    {
        id: 16,
        name: "Evetor EFIT-533F Exercise Bike",
        price: 13500,
        description: "Compact stationary exercise bike with adjustable resistance, designed for cardiovascular conditioning, lower limb rehabilitation, and endurance training in clinical and home settings.",
        image: imgEvetorBike
    },
    {
        id: 17,
        name: "Exercise Resistance Band (Sports Band)",
        price: 1000,
        description: "Elastic resistance band ideal for strength training, stretching, and rehabilitation exercises, helping improve muscle strength, flexibility, and joint stability for all fitness levels.",
        image: imgExerciseBand
    },
    {
        id: 18,
        name: "Foldable Physiotherapy Exercise Bed",
        price: 14000,
        description: "Space-saving treatment bed designed for clinics and home visits, offering a sturdy and comfortable surface for manual therapy, exercise, and patient assessment.",
        image: imgFoldableBed
    },
    {
        id: 19,
        name: "Folding Pedal Exerciser",
        price: 2700,
        description: "Compact folding pedal exerciser for seated upper and lower limb cycling, improving circulation, joint mobility, and muscle strength in elderly and post-stroke patients.",
        image: imgFoldingPedal
    },
    {
        id: 20,
        name: "Full Spine Anatomical Model",
        price: 5000,
        description: "Life-size full spine model showing vertebrae, discs, and pelvis, perfect for teaching posture, spinal disorders, and treatment plans to patients and students.",
        image: imgFullSpine
    },
    {
        id: 21,
        name: "Hand Joint Model",
        price: 2200,
        description: "Detailed anatomical hand model showing bones, joints, and ligaments, ideal for patient education on hand injuries, arthritis, and post-surgical rehabilitation planning.",
        image: imgHandJoint
    },
    {
        id: 22,
        name: "Hydraulic Home Fitness Stepper with Handle",
        price: 7500,
        description: "Hydraulic mini stepper with adjustable resistance and stabilising handle bar, providing low-impact cardiovascular and lower limb strengthening workouts for home use.",
        image: imgHydraulicStepper
    },
    {
        id: 23,
        name: "Infrared Heat Lamp with Controller",
        price: 3500,
        description: "Infrared heat lamp with adjustable controller, delivering focused therapeutic warmth to relieve muscle tension, joint pain, and improve local circulation.",
        image: imgInfraredController
    },
    {
        id: 24,
        name: "Infrared Stand 275W with Timer & Regulator",
        price: 5500,
        description: "Height-adjustable infrared stand with 275-watt bulb, built-in timer, and intensity regulator, providing controlled heat therapy for pain relief and muscle relaxation.",
        image: imgInfraredStand275
    },
    {
        id: 25,
        name: "Kinesiology Sports Tape",
        price: 900,
        description: "Elastic kinesiology tape that supports muscles and joints without limiting movement, helps reduce pain, swelling, and speeds recovery during sports and daily activities.",
        image: imgKinesiologyTape
    },
    {
        id: 26,
        name: "Knee Joint Anatomy Model",
        price: 1800,
        description: "Detailed knee joint model showing bones, ligaments, and cartilage, ideal for explaining injuries like ACL tears, osteoarthritis, and post-surgery rehab protocols.",
        image: imgKneeJoint
    },
    {
        id: 27,
        name: "LHC Brand Digital Interferential Therapy Machine",
        price: 70000,
        description: "LHC digital interferential therapy unit that uses medium-frequency alternating currents to penetrate deep tissues, relieving pain and reducing muscle spasm effectively.",
        image: imgLHCInterferential
    },
    {
        id: 28,
        name: "LHC-101 TENS + MS Combination Physiotherapy Machine",
        price: 7500,
        description: "Combination TENS and muscle stimulation device from LHC, offering dual-therapy capability for simultaneous pain relief and motor point stimulation in one compact unit.",
        image: imgLHCTensMs
    },
    {
        id: 29,
        name: "Manual Exercise Bed (SS & MS Frame)",
        price: 8500,
        description: "Durable manual exercise bed made with stainless steel and mild steel, designed for therapeutic exercises, stretching, and patient positioning in physiotherapy settings.",
        image: imgManualBed
    },
    {
        id: 30,
        name: "Massage Gun",
        price: 1050,
        priceFrom: true,
        description: "High-frequency percussion massage gun with multiple interchangeable heads, delivering deep tissue vibration therapy to relieve soreness, improve recovery, and reduce muscle stiffness.",
        image: imgMassageGun
    },
    {
        id: 31,
        name: "Mini Human Skeleton Model",
        price: 1800,
        description: "Portable skeleton model with key bones and joints, excellent for basic anatomical teaching, clinic demonstrations, and patient education in physiotherapy practice.",
        image: imgMiniSkeleton
    },
    {
        id: 32,
        name: "Mini Shockwave Therapy Machine",
        price: 25000,
        description: "Compact extracorporeal shockwave device used to relieve chronic muscle and tendon pain, promote tissue healing, and support faster recovery in sports and orthopaedic rehab.",
        image: imgMiniShockwave
    },
    {
        id: 33,
        name: "Mini T.E.N.S. Two Channel Physiotherapy Machine",
        price: 5500,
        description: "Portable dual-channel TENS unit for on-the-go pain relief, featuring adjustable intensity settings and multiple waveforms suitable for both acute and chronic pain management.",
        image: imgMiniTens
    },
    {
        id: 34,
        name: "Muscle Stimulator-Dt (Model LNC-225)",
        price: 20000,
        description: "LNC-225 muscle stimulator providing targeted electrical stimulation for muscle re-education, spasm reduction, and strengthening in post-injury and neurological rehabilitation.",
        image: imgMuscleStimulator
    },
    {
        id: 35,
        name: "Non-Luminous Infrared (IRR) Big Stand",
        description: "Large non-luminous infrared therapy stand delivering deep, penetrating heat for wide-area treatment of muscle pain, joint stiffness, and improved blood circulation.",
        image: imgIRRBigStand
    },
    {
        id: 36,
        name: "Non-Luminous Infrared (IRR) Small Size",
        price: 7000,
        description: "Compact non-luminous infrared lamp for targeted heat therapy, suitable for small joint treatment, home use, and localised pain relief in physiotherapy clinics.",
        image: imgIRRSmall
    },
    {
        id: 37,
        name: "Non‑Luminous IRR Stand (Infrared Therapy Stand)",
        description: "Height-adjustable infrared therapy stand with non-luminous IR lamp head, providing deep heat for pain relief, muscle relaxation, and improved local blood circulation.",
        image: imgNonLuminousIRR
    },
    {
        id: 38,
        name: "Rehabilitation Robot Glove – Single Finger",
        description: "Smart robotic glove targeting individual finger rehabilitation with motorised resistance and assistance, supporting recovery from stroke, nerve injury, or hand surgery.",
        image: imgRehabRobotSingle
    },
    {
        id: 39,
        name: "Rehabilitation Robot Glove Set",
        description: "Complete robotic glove rehabilitation system supporting full hand passive and active-assisted exercises, designed for stroke patients and hand function recovery.",
        image: imgRehabRobotSet
    },
    {
        id: 40,
        name: "Robotic Hand Exercise Trainer",
        price: 10000,
        description: "Rehabilitation robotic hand device assisting active and passive finger and hand movements, helping patients regain strength, coordination, and functional use after stroke or nerve injury.",
        image: imgRoboticHand
    },
    {
        id: 41,
        name: "SONOPOWER-003 Digital Ultrasonic Therapy Machine",
        price: 25500,
        description: "Digital ultrasound therapy machine delivering precise therapeutic ultrasound for tissue heating, pain relief, and soft tissue healing at 1MHz frequency.",
        image: imgSonopowerDig003
    },
    {
        id: 42,
        name: "SONOPOWER-004 Digital Ultrasonic Therapy Machine",
        price: 35000,
        description: "Advanced digital ultrasound therapy device with dual frequency modes, offering enhanced deep tissue penetration for faster healing and effective pain management.",
        image: imgSonopowerDig004
    },
    {
        id: 43,
        name: "Shockwave Therapy Machine (Alternate Model)",
        price: 150000,
        description: "Alternate ESWT shockwave system for non-invasive musculoskeletal pain treatment, ideal for calcific tendinitis, heel spur, and chronic soft tissue disorders.",
        image: imgShockwaveAlt
    },
    {
        id: 44,
        name: "Shortwave Diathermy Therapy Machine",
        price: 16500,
        description: "Shortwave therapy device delivering deep heat to muscles and joints, used to reduce pain, stiffness, and muscle spasm in physiotherapy and rehabilitation clinics.",
        image: imgShortwaveDiathermy
    },
    {
        id: 45,
        name: "Shortwave Diathermy (SWD) Bulb 250 and 500 Watt",
        price: 4000,
        description: "Replacement SWD bulbs available in 250W and 500W capacities, compatible with standard shortwave diathermy machines for continued deep heat therapy sessions.",
        image: imgShortwaveBulb
    },
    {
        id: 46,
        name: "Shoulder Joint Model",
        description: "Compact shoulder joint anatomical model ideal for clinical demonstrations, explaining shoulder anatomy, common injuries, and post-operative rehabilitation to patients.",
        image: imgShoulderJointAlt
    },
    {
        id: 47,
        name: "Sonopower Therapy 1 MHz",
        price: 35000,
        description: "1MHz therapeutic ultrasound device for targeted deep tissue treatment, improving blood flow, reducing scar tissue, and accelerating musculoskeletal healing.",
        image: imgSonopower1mz
    },
    {
        id: 48,
        name: "Sonopower Therapy 1 and 3 MHz",
        price: 55000,
        description: "Dual-frequency ultrasound therapy machine supporting both 1MHz and 3MHz modes, offering versatile depth control for treating superficial and deep tissue conditions.",
        image: imgSonopower13mz
    },
    {
        id: 49,
        name: "Spiky Tactile Balance Cushion",
        price: 1000,
        description: "Textured balance cushion with sensory spikes for proprioception training, core stability, and tactile stimulation, suitable for rehabilitation and balance improvement exercises.",
        image: imgSpikyCushion
    },
    {
        id: 50,
        name: "Stainless Steel Gua Sha Scraping Massage Tool Set",
        description: "Professional stainless steel Gua Sha tool set for IASTM (instrument-assisted soft tissue mobilisation), improving fascia health, reducing adhesions, and relieving muscle tension.",
        image: imgGuaSha
    },
    {
        id: 51,
        name: "Stimpower",
        price: 35000,
        description: "Versatile electrical stimulation unit combining TENS, EMS, and interferential current modes for comprehensive pain management and neuromuscular rehabilitation in clinic settings.",
        image: imgStimpower
    },
    {
        id: 52,
        name: "TENS Machine Pin Pad",
        price: 120,
        description: "Replacement pin pad electrode set for TENS machines, ensuring secure and hygienic electrode connections for consistent electrical stimulation during physiotherapy treatments.",
        image: imgTansPinPad
    },
    {
        id: 53,
        name: "Ultrasound Therapy Machine",
        description: "Therapeutic ultrasound device delivering deep tissue heating and micro-massage, helping reduce pain, inflammation, and promote soft tissue healing in physiotherapy practice.",
        image: imgUltrasound
    },
    {
        id: 54,
        name: "Weight Cuff (Ankle/Wrist Weight)",
        price: 250,
        priceFrom: true,
        description: "Adjustable weight cuff for ankle or wrist, used to add resistance during strengthening and gait training exercises, improving muscle power and endurance in rehabilitation programs.",
        image: imgWeightCuff
    },
    {
        id: 55,
        name: "Acupuncture Needle",
        description: "Sterile, single-use acupuncture needles in various gauges and lengths, precision-engineered for dry needling and traditional acupuncture therapy with minimal patient discomfort.",
        image: imgAcupunctureNeedle
    },
    {
        id: 56,
        name: "Anatomical Human Skeleton with Nerve Model",
        price: 7000,
        description: "Full-size human skeleton model with highlighted nerve pathways, ideal for teaching neuroanatomy, explaining nerve compression syndromes, and demonstrating rehabilitation strategies.",
        image: imgAnatomicalSkeleton
    },
    {
        id: 57,
        name: "Ankle Joint Model",
        price: 1800,
        description: "Detailed ankle joint anatomical model displaying bones, ligaments, and tendons, ideal for explaining ankle sprains, fractures, and rehabilitation procedures to patients.",
        image: imgAnkleJoint
    },
    {
        id: 58,
        name: "Ballistic Extracorporeal Shock Wave Therapy (ESWT) Machine",
        price: 250000,
        description: "Ballistic ESWT machine delivering high-energy shockwaves to break down calcifications, stimulate tissue regeneration, and treat chronic tendinopathies and plantar fasciitis.",
        image: imgBallisticESWT
    },
    {
        id: 59,
        name: "Cervical Spine Anatomical Models",
        price: 3200,
        description: "Detailed cervical spine model with individual vertebrae, intervertebral discs, and nerve roots, essential for explaining cervical disc herniation and nerve compression to patients.",
        image: imgCervicalSpine
    },
    {
        id: 60,
        name: "Dumbbell 2kg",
        price: 700,
        description: "Lightweight 2kg dumbbell suitable for progressive resistance exercises, early-stage upper limb rehabilitation, and strength conditioning under physiotherapy supervision.",
        image: imgDumbbell2kg
    },
    {
        id: 61,
        name: "Dumbbell 5kg",
        price: 1750,
        description: "5kg dumbbell for intermediate resistance training and upper limb strengthening, suitable for progressive rehabilitation and functional fitness programs.",
        image: imgDumbbell5kg
    },
    {
        id: 62,
        name: "Hernia Discal Model",
        price: 2000,
        description: "Educational model demonstrating intervertebral disc herniation and nerve root compression, helping physiotherapists explain spinal pathology and treatment rationale to patients.",
        image: imgHerniaDiscal
    },
    {
        id: 63,
        name: "Infrared Heat Therapy Lamp with Stand 275W",
        price: 6500,
        priceFrom: true,
        description: "275-watt infrared heat therapy lamp on adjustable stand, providing targeted deep heat treatment for muscle aches, joint pain, and improved local blood circulation.",
        image: imgInfraredLampStand
    },
    {
        id: 64,
        name: "Lumbar Spine Anatomy Model",
        price: 2500,
        description: "Life-size lumbar spine model showing vertebrae, discs, and sacrum, perfect for patient education on lower back pain, disc disorders, and lumbar rehabilitation protocols.",
        image: imgLumbarSpine
    },
    {
        id: 65,
        name: "Patient Examination Bed",
        price: 11500,
        description: "Sturdy patient examination bed with easy-clean upholstery and stable frame, providing a safe and comfortable surface for clinical assessments and physiotherapy examinations.",
        image: imgPatientBed
    },
    {
        id: 66,
        name: "Pelvis Spine Model",
        price: 2800,
        description: "Anatomical pelvis and lumbar spine model illustrating sacroiliac joints, disc levels, and pelvic alignment, essential for explaining posture disorders and low back conditions.",
        image: imgPelvisSpine
    },
    {
        id: 67,
        name: "Peanut Ball",
        price: 1200,
        description: "Peanut-shaped exercise ball providing enhanced stability for Pilates, yoga, and physiotherapy exercises, reducing rolling tendency for improved balance and core strengthening.",
        image: imgPenutBall
    },
    {
        id: 68,
        name: "Pulse Cold Compression Therapy Machine",
        price: 65000,
        description: "Integrated cold compression therapy system combining adjustable pneumatic compression with cryotherapy to control swelling, reduce pain, and accelerate post-injury or post-surgical recovery.",
        image: imgPulseCold
    },
    {
        id: 69,
        name: "rTMS Brain Therapy Machine",
        price: 65000,
        description: "Repetitive Transcranial Magnetic Stimulation system delivering non-invasive magnetic pulses to targeted brain areas, supporting treatment of neurological and psychiatric conditions under medical supervision.",
        image: imgRTMS
    },
    {
        id: 70,
        name: "FisioBox Radial Shockwave Therapy (RSWT)",
        price: 900000,
        description: "Radial shockwave therapy workstation with high-resolution smart display, modular multi-layer design, ergonomic radial handpiece and tips, comprehensive safety features and a heavy-duty mobile workstation.",
        image: imgPdf97
    },
    {
        id: 71,
        name: "Chiropractic Bed Electric",
        price: 600000,
        description: "Electrically operated chiropractic treatment bed for spinal therapy and adjustment sessions in clinics. Country of Origin: China.",
        image: imgPdf123
    },
    {
        id: 72,
        name: "PMST Machine",
        price: 600000,
        description: "PMST electromagnetic therapy system for pain relief and rehabilitation treatments. Country of Origin: China.",
        image: imgPdf124
    },
    {
        id: 73,
        name: "Advanced Focused Shockwave Therapy (ESWT)",
        price: 530000,
        description: "High-precision focused shockwave therapy (ESWT) with focused waves, smart touchscreen interface and ergonomic applicator handpiece.",
        image: imgPdf95
    },
    {
        id: 74,
        name: "Advanced High-Intensity Laser Therapy (HILT)",
        price: 530000,
        description: "High-intensity laser therapy system with multi-joint articulated arm, advanced touchscreen control panel and emergency safety stop key.",
        image: imgPdf96
    },
    {
        id: 75,
        name: "Advanced Focused Shockwave Therapy (ESWT) with Smart Control",
        price: 520000,
        description: "High-precision focused shockwave therapy (ESWT) with smart touchscreen control and ergonomic handpiece and cable.",
        image: imgPdf101
    },
    {
        id: 76,
        name: "TECAR PRO MAX",
        price: 520000,
        description: "Integrated TECAR (RET/CET) therapy and electrotherapy system with TENS and IFC modes, advanced anatomical smart interface, multi-channel output and ergonomic design with storage.",
        image: imgPdf98
    },
    {
        id: 77,
        name: "Intelect Puls",
        price: 500000,
        description: "Intelect Puls series physiotherapy machine used for pain relief and rehabilitation. Country of Origin: China.",
        image: imgPdf83
    },
    {
        id: 78,
        name: "Piezonia PZO-G1 Focused Shockwave",
        price: 500000,
        description: "Piezonia PZO-G1 piezoelectric focused shockwave therapy device used for pain relief and rehabilitation. Country of Origin: China.",
        image: imgPdf84
    },
    {
        id: 79,
        name: "PMST LOOP PRO MAX PEMF System",
        price: 420000,
        description: "High-energy pulsed electromagnetic field (PEMF) system with multi-size electromagnetic loops, advanced smart interface with pulse waveform, anatomical treatment protocols and heavy-duty mobile stand.",
        image: imgPdf100
    },
    {
        id: 80,
        name: "Advanced Focused Shockwave Therapy (ESWT) with Touchscreen",
        price: 300000,
        description: "High-precision focused shockwave therapy (ESWT) with high-precision focused energy, smart touchscreen control and ergonomic handpiece and cable.",
        image: imgPdf99
    },
    {
        id: 81,
        name: "PMST and Laser Therapy System",
        price: 250000,
        description: "Combined PMST and laser therapy system for pain relief and rehabilitation treatments.",
        image: imgPdf144
    },
    {
        id: 82,
        name: "SWD 500 Shortwave Diathermy (India)",
        price: 200000,
        description: "500 watt shortwave diathermy machine for deep heat therapy in physiotherapy clinics. Country of Origin: India.",
        image: imgPdf125
    },
    {
        id: 83,
        name: "Portable Multi-Functional Diagnostic/Therapy Workstation",
        price: 190000,
        description: "Portable workstation with vertical high-definition smart display, sleek dual-tone tower design, premium heavy-duty flight case and ultra-smooth 4-wheel rolling base.",
        image: imgPdf107
    },
    {
        id: 84,
        name: "Electrowave-500 Shortwave Diathermy (SWD)",
        price: 150000,
        description: "Shortwave diathermy machine with dual-knob precision tuning control, heavy-duty metal cabinet with ventilation, integrated heavy cable and pad holder, on industrial castor wheels for mobility.",
        image: imgPdf34
    },
    {
        id: 85,
        name: "LHC 500W Shortwave Diathermy",
        price: 150000,
        description: "500-watt shortwave diathermy model manufactured by LHC Medical System, with digital timer and intensity control, on castor wheels for mobility in clinical settings.",
        image: imgPdf36
    },
    {
        id: 86,
        name: "Professional Radial Pneumatic Shockwave Therapy Machine",
        price: 130000,
        description: "Professional radial pneumatic shockwave therapy machine using ballistic principles to generate pressure waves aimed at tissue sources to dissolve calcium deposits and improve vascularization. Country of Origin: China.",
        image: imgPdf46
    },
    {
        id: 87,
        name: "LHC-5000DX Physio Laser Therapy (LLLT)",
        price: 130000,
        description: "Low-level laser therapy (LLLT) system with dual therapeutic probes (multi-diode configuration), large centered digital display, sleek table-top design and integrated safety and quick controls.",
        image: imgPdf103
    },
    {
        id: 88,
        name: "AUTOTRAC.500 Digital Traction Machine",
        price: 75000,
        description: "Digital traction machine with pulling power adjustable from 5 to 50 kgs, auto-release engage mechanism, silent motor and patient safety switch. Country of Origin: India.",
        image: imgPdf23
    },
    {
        id: 89,
        name: "LHC-800 Auto Traction",
        price: 65000,
        description: "Auto traction (lumbar) unit with pulling power adjustable from 5 to 50 kgs, auto-release engage mechanism, silent motor and patient safety switch. Country of Origin: India.",
        image: imgPdf21
    },
    {
        id: 90,
        name: "FITWAY FW1000T Motorized Treadmill",
        price: 55000,
        description: "Motorized treadmill with advanced digital console, ergonomic quick-control panel, emergency safety stop key, integrated storage and media device holder and dual-grip heart rate monitor. Country of Origin: China.",
        image: imgPdf91
    },
    {
        id: 91,
        name: "6-Channel T.E.N.S.",
        price: 35000,
        description: "6-channel T.E.N.S. unit with digital LCD display, pulse width modulation and sweep modes, treatment timer from 0 to 99 minutes with automatic cutoff buzzer, and frequency adjustable from 2 Hz to 150 Hz. Country of Origin: India.",
        image: imgPdf129
    },
    {
        id: 92,
        name: "Meditech Digital Cervical and Lumbar Traction",
        price: 30000,
        description: "Digital cervical and lumbar traction machine by Meditech India, with 50Hz frequency, 240V voltage, hold time 0-80 seconds, rest time 1-20 seconds and LED display. Country of Origin: India.",
        image: imgPdf24
    },
    {
        id: 93,
        name: "Premium CPM Knee and Hip Rehabilitation System",
        price: 30000,
        description: "Continuous passive motion (CPM) system for knee and hip rehabilitation with precise angle and range of motion control, ergonomic padded leg support with safety straps, adjustable patient height track and robust, silent mechanical drive.",
        image: imgPdf104
    },
    {
        id: 94,
        name: "5-in-1 Combination Therapy Physiotherapy Machine",
        price: 28000,
        description: "5-in-1 combination therapy machine with I.F.T. (interferential therapy), T.E.N.S., M.S. (muscle stimulator) and deep heat therapy modes.",
        image: imgPdf133
    },
    {
        id: 95,
        name: "4-in-1 Combination Therapy Unit",
        price: 25000,
        description: "4-in-1 combination therapy unit with I.F.T., TENS, M.S. (muscle stimulator EMS) and digital ultrasonic therapy. Country of Origin: India.",
        image: imgPdf130
    },
    {
        id: 96,
        name: "Quadriceps Chair",
        price: 22000,
        description: "Quadriceps exercise chair for knee strengthening and lower limb rehabilitation exercises in physiotherapy clinics.",
        image: imgPdf143
    },
    {
        id: 97,
        name: "IFT+TENS+MS (LHC)",
        price: 20000,
        description: "3-in-1 physiotherapy machine offering interferential therapy (IFT), transcutaneous electrical nerve stimulation (TENS) and muscle stimulation (MS) for pain relief and rehabilitation.",
        image: imgPdf85
    },
    {
        id: 98,
        name: "Traction Bed",
        price: 16500,
        description: "A traction bed is a specialized physical therapy table used to gently stretch the spine and joints.",
        image: imgPdf9
    },
    {
        id: 99,
        name: "Tolly (Clinic Trolley)",
        price: 15000,
        description: "Equipment trolley for clinic use. Made in China.",
        image: imgPdf102
    },
    {
        id: 100,
        name: "Patient Bed 1-Function",
        price: 14000,
        description: "1-function manual patient bed with hand cranks for adjusting the backrest and leg position. Country of Origin: Bangladesh.",
        image: imgPdf4
    },
    {
        id: 101,
        name: "Device Trolley",
        price: 14000,
        description: "Device trolley for holding and moving therapy equipment in clinics. Made in China.",
        image: imgPdf92
    },
    {
        id: 102,
        name: "Patient Bed (Single Crank)",
        price: 13500,
        description: "Single crank patient bed designed for complete patient comfort, with optional configurations such as table, mattress and grid over the bed. Country of Origin: Bangladesh.",
        image: imgPdf11
    },
    {
        id: 103,
        name: "Premium Therapy Training Stairs with Ramp (Corner Setup)",
        price: 12000,
        description: "Premium physical therapy dual training system with stairs and ramp combo in a corner setup, adjustable, with stainless steel handrails, anti-slip high-traction surface and sturdy wooden platform base.",
        image: imgPdf106
    },
    {
        id: 104,
        name: "Premium Wall-Mounted Shoulder Wheel",
        price: 11000,
        description: "Premium wall-mounted shoulder wheel for upper limb rehabilitation, with high-grade chrome-plated steel wheel, adjustable resistance mechanism, 360-degree fluid rotation with adjustable handle and solid wooden wall-mount base.",
        image: imgPdf105
    },
    {
        id: 105,
        name: "Portable Clinics Support Trolley",
        price: 11000,
        description: "Portable trolley for clinics to support devices like ultrasound or ECG machines. Made in China.",
        image: imgPdf108
    },
    {
        id: 106,
        name: "Electric Mini Exercise Bike",
        price: 9000,
        description: "Compact electric mini exercise bike for seated upper and lower limb cycling, improving circulation, joint mobility and muscle strength in elderly and post-stroke patients. Country of Origin: China.",
        image: imgPdf86
    },
    {
        id: 107,
        name: "Hijama Chair",
        price: 8000,
        description: "Chair designed for hijama (cupping) therapy sessions in clinics.",
        image: imgPdf146
    },
    {
        id: 108,
        name: "X Ray View Box",
        price: 8000,
        description: "X-ray view box for reading X-ray films in clinics and hospitals. Country of Origin: China.",
        image: imgPdf121
    },
    {
        id: 109,
        name: "Digital Deep Heat Therapy Machine",
        price: 8000,
        description: "Digital deep heat therapy machine for physiotherapy treatment. Country of Origin: India.",
        image: imgPdf127
    },
    {
        id: 110,
        name: "Wheelchair",
        price: 7500,
        description: "Manual folding wheelchair with semi-fold chromed steel body and 120 kg load capacity. Origin: China.",
        image: imgPdf134
    },
    {
        id: 111,
        name: "Phoenix A2 Pro Athlete Massage Gun",
        price: 7000,
        description: "Phoenix A2 Pro athlete massage gun with high frequency percussion for muscle relaxation and body recovery, supplied with a portable bag. Certification: CE.",
        image: imgPdf58
    },
    {
        id: 112,
        name: "BA0524V Massage Gun Deep Tissue",
        price: 5500,
        description: "Deep tissue percussion massage gun for full body, with 60W brushless motor, 10-12mm travel distance, 30 speed levels from 1800 to 3200 beats/min, 6 massage heads and touch screen control. Country of Origin: China.",
        image: imgPdf60
    },
    {
        id: 113,
        name: "Mini Ultrasonic Therapy Machine (PHS-2025)",
        price: 5000,
        description: "Portable mini ultrasonic therapy machine (Model PHS-2025) used in physiotherapy and rehabilitation for muscle relaxation and pain relief. Country of Origin: India.",
        image: imgPdf126
    },
    {
        id: 114,
        name: "Bedside Cabinet",
        price: 4000,
        description: "Medical bedside locker with wheels, featuring a blue drawer, an open shelf and a lower locker. Country of Origin: Bangladesh.",
        image: imgPdf115
    },
    {
        id: 115,
        name: "Omron Digital Blood Pressure Machine HEM 7120",
        price: 4000,
        description: "Fully automatic upper-arm digital blood pressure monitor with IntelliSense technology for comfortable and precise readings, one-touch operation and irregular heartbeat detection. Origin: Vietnam.",
        image: imgPdf136
    },
    {
        id: 116,
        name: "12V Massage Gun",
        price: 3500,
        description: "Rechargeable massage gun with a long-lasting 2600mAh lithium battery, lasting up to 3-8 hours of use after a full charge in just 2.5 hours.",
        image: imgPdf59
    },
    {
        id: 117,
        name: "Three Step Clinics Support Trolley",
        price: 3500,
        description: "Three step clinic support trolley. Country of Origin: Bangladesh.",
        image: imgPdf113
    },
    {
        id: 118,
        name: "Trolly 2 Step S.S",
        price: 3200,
        description: "Two step stainless steel trolley for clinics. Country of Origin: Bangladesh.",
        image: imgPdf114
    },
    {
        id: 119,
        name: "Rossmax Z1 Digital Blood Pressure Monitor",
        price: 2300,
        description: "Digital blood pressure monitor designed for accurate and easy BP measurement, with one-touch operation and a clear LCD display, ideal for home use.",
        image: imgPdf118
    },
    {
        id: 120,
        name: "Double Head Massager",
        price: 1800,
        description: "Handheld double head massager with infrared heating, dual massage and vibration function, ergonomically designed long handle, speed control and two detachable heads. Origin: China.",
        image: imgPdf135
    },
    {
        id: 121,
        name: "Jumper Pulse Oximeter",
        price: 1550,
        description: "Fingertip pulse oximeter that measures SpO2 (blood oxygen saturation) and pulse rate in just a few seconds, with a high-performance OLED display.",
        image: imgPdf116
    },
    {
        id: 122,
        name: "Philips IRR Bulb",
        price: 1500,
        description: "Philips infrared therapy bulb. Country of Origin: Poland.",
        image: imgPdf120
    },
    {
        id: 123,
        name: "Camry Digital Weight Machine EB9383",
        price: 1300,
        description: "Camry digital body weight machine, model EB9383. Country of Origin: China.",
        image: imgPdf122
    },
    {
        id: 124,
        name: "Foam Roller",
        price: 1200,
        description: "Foam roller for exercise, muscle recovery and physiotherapy routines. Country of Origin: China.",
        image: imgPdf88
    },
    {
        id: 125,
        name: "Medical Oxygen Regulator with Flow Meter",
        price: 1100,
        description: "Complete oxygen delivery system with pressure regulator, flow meter and humidifying bottle, with accurate adjustable flow control (0-15 L/min).",
        image: imgPdf111
    },
    {
        id: 126,
        name: "Hijama Set / Cupping Set 12pcs",
        price: 900,
        description: "Hijama cupping set with 12 pieces for massage cupping and dry cupping therapy. Country of Origin: China.",
        image: imgPdf119
    },
    {
        id: 127,
        name: "Physique Gym Ball",
        price: 800,
        description: "The Physique Gym Ball is a large inflatable ball designed to train performance at all levels while providing an unstable surface. Country of Origin: China.",
        image: imgPdf50
    },
    {
        id: 128,
        name: "Baby Fingertip Pulse Oximeter",
        price: 800,
        description: "Baby fingertip pulse oximeter with a gentle pediatric sensor for accurate SpO2 and pulse rate monitoring, lightweight with an easy-to-read display, perfect for home and neonatal care.",
        image: imgPdf117
    },
    {
        id: 129,
        name: "SAMSON Gel Exercise Ball (Round Shape)",
        price: 800,
        description: "Gel exercise ball (round shape) for strengthening grip, improving hand mobility and relieving stress, with a soft yet firm texture, ideal for therapy, fitness or relaxation.",
        image: imgPdf142
    },
    {
        id: 130,
        name: "Wooden Foot Massager (Dual Sided Roller)",
        price: 600,
        description: "Wooden foot massager with dual sided roller, a home, gym or sports exerciser for men and women.",
        image: imgPdf138
    },
    {
        id: 131,
        name: "Foot Massager Roller",
        price: 400,
        description: "Foot massager roller, a home, gym or sports exerciser for men and women.",
        image: imgPdf140
    },
    {
        id: 132,
        name: "Pully",
        price: 250,
        description: "Pulley exerciser for shoulder and upper limb rehabilitation exercises.",
        image: imgPdf137
    },
    {
        id: 133,
        name: "TYNOR Thera Band",
        price: 250,
        description: "High-quality elastic thera band used for physiotherapy exercises and rehabilitation routines, offering resistance training for muscle strengthening and flexibility improvement for users of all fitness levels.",
        image: imgPdf141
    },
    {
        id: 134,
        name: "Dumbbell 0.5 kg",
        price: 200,
        description: "Lightweight 0.5kg dumbbell with ergonomic grip, suitable for early-stage physiotherapy exercises, wrist strengthening and upper limb rehabilitation protocols. Country of Origin: China.",
        image: imgPdf51
    },
    {
        id: 135,
        name: "Acu Wooden Hand Roller",
        price: 200,
        description: "Acu wooden hand roller massager, a home, gym or sports exerciser for men and women.",
        image: imgPdf139
    },
    {
        id: 136,
        name: "Nebulizer Mask (Adult)",
        price: 80,
        description: "Nebulizer mask for adults, allowing the patient to inhale aerosol medication through the nose and mouth during treatment.",
        image: imgPdf112
    },
    {
        id: 137,
        name: "Advanced Shortwave Diathermy (SWD) 500W",
        description: "Heavy-duty 500W shortwave diathermy with continuous and pulsed therapy, dual adjustable disc applicators (Schliephake pads), analogue and digital precision control panel and rugged cabinet design with cooling vents.",
        image: imgPdf35
    },
    {
        id: 138,
        name: "Wax Bath Machine 10L",
        description: "Wax bath machine with 10L capacity and 100% stainless steel body for paraffin wax therapy.",
        image: imgPdf89
    },
    {
        id: 139,
        name: "Wax Bath Machine 14L",
        description: "Wax bath machine with 14L capacity and 100% stainless steel body for paraffin wax therapy.",
        image: imgPdf90
    },
    {
        id: 140,
        name: "Aesthetic Equipment Trolley",
        description: "Aesthetic equipment trolley for clinics. Made in China.",
        image: imgPdf93
    },
    {
        id: 141,
        name: "Dual-Tier Adjustable Device Trolley",
        description: "Dual-tier adjustable device trolley for clinics. Made in China.",
        image: imgPdf94
    },
    {
        id: 142,
        name: "ECG Machine (6 Channel)",
        description: "ECG machine (6 channel) with 7 inch high resolution color touch screen, 12-lead simultaneous acquisition and display, automatic measurement and interpretation, and complete digital filters resisting baseline drift, AC and EMG interference. Country of Origin: China.",
        image: imgPdf109
    },
    {
        id: 143,
        name: "CPR Model",
        description: "The Brayden CPR manikin lets students see the real point of CPR, getting blood flow to the brain and other organs. Country of Origin: China.",
        image: imgPdf110
    },
    {
        id: 144,
        name: "Laser Therapy Unit",
        description: "Laser therapy unit, corded electric with metal body. Brand: PHYSIO, Factory Delhi, India.",
        image: imgPdf128
    },
    {
        id: 145,
        name: "LHC-107 Digital Ultrasonic Therapy Machine",
        description: "Digital ultrasonic therapy machine with digital display panels and mode select interface. Country of Origin: India.",
        image: imgPdf131
    },
    {
        id: 146,
        name: "Microprocessor 4-Channel TENS + Ultrasonic Combination Therapy Machine",
        description: "Microprocessor-based 4-channel TENS automode combination therapy machine with 1 MHz ultrasonic therapy. Country of Origin: India.",
        image: imgPdf132
    },
    {
        id: 147,
        name: "Dental Model Practice Typodont Teeth Model",
        price: 900,
        description: "Dental practice typodont teeth model for dental training, demonstration and patient education.",
        image: imgSkel1
    },
    {
        id: 148,
        name: "Evodent Ideal Dental Model",
        price: 700,
        description: "Full mouth dental demonstration model for patient education and dental practice explanation.",
        image: imgSkel2
    },
    {
        id: 149,
        name: "Baby Teeth Model",
        price: 1200,
        description: "Baby teeth model showing the structure of children's teeth, for dental education and patient guidance.",
        image: imgSkel3
    },
    {
        id: 150,
        name: "A-105186 Urinary System Model",
        price: 1200,
        description: "Anatomical model of the human urinary system (Axis Scientific A-105186) for medical study and patient education.",
        image: imgSkel4
    },
    {
        id: 151,
        name: "Human Liver Anatomical Model",
        price: 2100,
        description: "Anatomical model of the human liver for medical study, training and patient education.",
        image: imgSkel5
    },
    {
        id: 152,
        name: "Human Duodenum Model",
        description: "Anatomical model of the human duodenum for medical study and digestive system education.",
        image: imgSkel6
    },
    {
        id: 153,
        name: "Eye Anatomical Model",
        price: 1500,
        description: "Anatomical model of the human eye for medical study, training and patient education.",
        image: imgSkel7
    },
    {
        id: 154,
        name: "Ear Anatomical Model",
        description: "Anatomical model of the human ear for medical study, training and patient education.",
        image: imgSkel8
    },
    {
        id: 155,
        name: "Human Nasal Cavity, Oral Cavity, Throat and Pharynx Model",
        price: 2000,
        description: "Study model of the human nasal cavity, oral cavity, throat and pharynx for medical teaching and patient education.",
        image: imgSkel9
    },
    {
        id: 156,
        name: "Human Knee Joint Model with Ligaments",
        price: 1200,
        description: "Human knee joint model with ligaments, for physiotherapy study, training and patient education.",
        image: imgSkel10
    },
    {
        id: 157,
        name: "Hand and Wrist Skeleton Model",
        price: 1200,
        description: "Skeleton model of the human hand and wrist for anatomy study and patient education.",
        image: imgSkel11
    },
    {
        id: 158,
        name: "Foot Bone Model",
        price: 1500,
        description: "Model of the human foot bones for anatomy study, physiotherapy training and patient education.",
        image: imgSkel12
    },
    {
        id: 159,
        name: "Anatomical Hip Model, Life-Size",
        price: 1900,
        description: "Life-size anatomical model of the human hip joint for study, training and patient education.",
        image: imgSkel13
    },
    {
        id: 160,
        name: "Hand Joint Anatomical Skeleton Model",
        price: 1200,
        description: "Hand joint anatomical skeleton model for human anatomy study and patient education.",
        image: imgSkel14
    },
    {
        id: 161,
        name: "Human Foot Bone Model",
        price: 1200,
        description: "Model of the human foot bones for anatomy study and patient education.",
        image: imgSkel15
    },
    {
        id: 162,
        name: "Life-Size Human Lumbar Vertebrae Anatomy Model",
        price: 1700,
        description: "Life-size anatomy model of the human lumbar vertebrae for spine study and patient education.",
        image: imgSkel16
    },
    {
        id: 163,
        name: "Colorectal Lesion Model",
        price: 1700,
        description: "Colorectal lesion model showing pathological diseases of the human colon and large intestine, for medical education.",
        image: imgSkel17
    },
    {
        id: 164,
        name: "Pathological Lumbar Disc Model with Base",
        price: 1000,
        description: "Pathological lumbar disc model with base, showing the lumbar section of the human spine for study and patient education.",
        image: imgSkel18
    },
    {
        id: 165,
        name: "Human Digestive System Model",
        price: 2300,
        description: "Human digestive system model showing the stomach, large intestine and cecum, for anatomy study and education.",
        image: imgSkel19
    },
    {
        id: 166,
        name: "Human Teeth Anatomical Model",
        price: 1800,
        description: "Anatomical model of human teeth for dental study, training and patient education.",
        image: imgSkel20
    },
    {
        id: 167,
        name: "Human Kidney Anatomical Model",
        price: 1500,
        description: "Anatomical model of the human kidney for medical study, training and patient education.",
        image: imgSkel21
    },
    {
        id: 168,
        name: "Human Stomach Anatomy Model",
        price: 2000,
        description: "Human stomach anatomy model for medical education, study and patient guidance.",
        image: imgSkel22
    },
    {
        id: 169,
        name: "Liver Organ Pathology Model, Removable",
        price: 2200,
        description: "Removable liver organ pathology model for medical study and patient education.",
        image: imgSkel23
    },
    {
        id: 170,
        name: "Uterine Anatomical Model",
        price: 1600,
        description: "Anatomical model of the female internal and external reproductive organs (uterine model) for medical study and education.",
        image: imgSkel24
    },
    {
        id: 171,
        name: "Nasal Cavity, Throat and Oral Cavity Anatomy Model",
        price: 1300,
        description: "Anatomical model of the nasal cavity, throat and oral cavity for medical study and patient education.",
        image: imgSkel25
    },
    {
        id: 172,
        name: "Human Pathological Lung Model",
        price: 1700,
        description: "Human pathological lung model showing the respiratory system, for medical study and education.",
        image: imgSkel26
    },
    {
        id: 173,
        name: "Endodontic Study Model",
        price: 1600,
        description: "Endodontic study model for dental training and tooth treatment demonstration.",
        image: imgSkel27
    },
    {
        id: 174,
        name: "Human Brain Model with Pathologies",
        price: 2800,
        description: "Anatomical model of the human brain with pathologies, for medical study and patient education.",
        image: imgSkel28
    },
    {
        id: 175,
        name: "Pelvic Model, 5-Section Lumbar Spine with Leg Bone",
        price: 1600,
        description: "5-section pelvic model with lumbar spine and pelvic leg bone, made of PVC, for anatomy study and education.",
        image: imgSkel29
    },
    {
        id: 176,
        name: "Human Uterus and Ovary Model",
        price: 1500,
        description: "Human uterus and ovary model showing the female reproductive organs, for medical study and patient education.",
        image: imgSkel30
    },
    {
        id: 177,
        name: "Human Female Pelvis Anatomical Model",
        price: 1800,
        description: "Anatomical model of the human female pelvis for medical study, training and patient education.",
        image: imgSkel31
    },
    {
        id: 178,
        name: "Female Pelvis Model, 9th Month of Pregnancy",
        price: 1700,
        description: "Anatomical model of a human female pelvis during the 9th month of pregnancy, for medical study and midwifery education.",
        image: imgSkel32
    },
    {
        id: 179,
        name: "XFT-2003D+ sEMG Biofeedback FES System",
        price: null,
        description: "XFT-2003D+ sEMG Biofeedback FES System is an EMG biofeedback functional electrical stimulation system for motor rehabilitation after stroke or peripheral nerve injury. It reads weak voluntary muscle signals and gives stimulation in time with the patient's own effort. It has dual channels, five training modes including mirror stimulation and game training, and shows EMG values for progress tracking. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew179
    },
    {
        id: 180,
        name: "XFT-2003J EMG Biofeedback FES Machine",
        price: null,
        description: "XFT-2003J is a swallowing biofeedback stimulator for swallowing rehabilitation. It detects muscle signals and gives electrical stimulation to help swallowing muscle exercise, with app based game feedback training. It is portable and rechargeable, with hydrogel electrodes. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew180
    },
    {
        id: 181,
        name: "XFT-2003K sEMG Biofeedback FES",
        price: null,
        description: "XFT-2003K sEMG Biofeedback FES is a clinic biofeedback electrical stimulator for limb muscle rehabilitation after stroke. Suction electrode cups read EMG signals and trigger stimulation to assist voluntary movement. It has dual channels and five modes including mirror stimulation, with EMG values shown for progress tracking. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew181
    },
    {
        id: 182,
        name: "XFT-2002 Pelvic Muscle Exerciser",
        price: null,
        description: "XFT-2002 Pelvic Muscle Exerciser is a pelvic floor rehabilitation system for women. Low frequency electrical pulses with biofeedback guide Kegel exercise for better bladder control and incontinence support. The display guides exercise, with automatic pressure detection and 12 treatment modes. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew182
    },
    {
        id: 183,
        name: "XFT-0010CK Pelvic Muscle Trainer",
        price: null,
        description: "XFT-0010CK Pelvic Muscle Trainer is a home pelvic floor trainer. An air filled internal probe measures contraction pressure and guides Kegel exercise with voice prompts and display feedback, for bladder control and postpartum recovery support. Battery powered and simple to use. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew183
    },
    {
        id: 184,
        name: "XFT-0010EA Pelvic Muscle Trainer",
        price: null,
        description: "XFT-0010EA Pelvic Muscle Trainer is a wireless pelvic muscle trainer for women. Gentle pulsed electrical stimulation makes pelvic floor muscles contract for Kegel exercise, bladder control and incontinence support at home. The wireless probe stores inside the main unit, with mobile app control and rechargeable power. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew184
    },
    {
        id: 185,
        name: "XFT-2003EA H2 Hand Rehab System",
        price: null,
        description: "XFT-2003EA H2 Hand Rehab System is a wearable hand rehabilitation system for upper limb weakness after stroke. It reads forearm EMG signals and gives stimulation matched to the patient's own effort. Integrated stainless steel electrodes in the wristband need no pads, with app control, OLED display and magnetic charging. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew185
    },
    {
        id: 186,
        name: "XFT-2005A Robotic Hand Gloves with EMG Biofeedback",
        price: null,
        description: "XFT-2005A Robotic Hand Gloves with EMG Biofeedback is a soft pneumatic robotic glove for hand rehabilitation after stroke or hand disability. An EMG wristband reads muscle signals and triggers the glove to assist finger bending and straightening. It has six training modes including single finger and mirror training. One glove per set, left or right. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew186
    },
    {
        id: 187,
        name: "XFT-2003E H1 Hand Rehab System",
        price: null,
        description: "XFT-2003E H1 Hand Rehab System is a wrist worn hand stimulator with surface EMG biofeedback and electrical stimulation for wrist and finger extension training after stroke. Built in stainless steel electrodes need no pads, with app control and EMG readings for progress tracking. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew187
    },
    {
        id: 188,
        name: "XFT-2001F G5 Foot Drop System for Children",
        price: null,
        description: "XFT-2001F G5 Foot Drop System is a fifth generation foot drop stimulator with an adjustable cuff suitable for children and adults. It tracks leg swing while walking and times electrical stimulation so the foot lifts at the right moment, for steadier and safer walking. Works on left or right leg. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew188
    },
    {
        id: 189,
        name: "XFT-2001E G4 Foot Drop System",
        price: null,
        description: "XFT-2001E G4 Foot Drop System is a wearable foot drop stimulator for foot drop after stroke and nerve injury. Walking mode assists foot lift during walking, and training mode exercises the muscle while sitting. It has a motion sensor with no heel switch, stainless steel electrodes, OLED display and magnetic charging. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew189
    },
    {
        id: 190,
        name: "Aukewel AK-BD19 TENS-Laser-Ultrasound Massager Machine",
        price: 150000,
        description: "Aukewel AK-BD19 is a combination home therapy device with TENS electrical stimulation, low-level laser and ultrasound massage in one unit. It is made for everyday pain relief and muscle relaxation at home. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew190
    },
    {
        id: 191,
        name: "MiracleQ Electro-Magnetic Therapy Machine (PEMF)",
        price: null,
        description: "MiracleQ Electro-Magnetic Therapy Machine is a professional pulsed electromagnetic field therapy unit. A coil applicator applies a strong pulsed magnetic field to the body to relieve musculoskeletal pain and help restore motor function. It has auto programs, a mobile trolley body and water cooling for clinic use. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew191
    },
    {
        id: 192,
        name: "Deep Muscle Stimulator Physiotherapy Machine (DMS)",
        price: 130000,
        description: "Deep Muscle Stimulator Physiotherapy Machine, known as DMS, delivers rapid vibration pulses into muscle and fascia. It is used in physiotherapy and sports recovery on large muscle groups to relax tight tissue and reduce pain. Vibration frequency and treatment time can be adjusted. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew192
    },
    {
        id: 193,
        name: "Tista TENS AK-D1 Muscle Stimulator",
        price: 10000,
        description: "Tista TENS AK-D1 Muscle Stimulator is a portable TENS unit that sends mild electrical pulses through skin pads to help reduce pain. It is used at home and in clinics, with adjustable intensity and battery power. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew193
    },
    {
        id: 194,
        name: "MUMS To Be Maternity Tens Machine for Women- Natural Pain Relief",
        price: 15000,
        description: "Mums To Be Maternity TENS Machine is a drug free TENS unit designed for women in labour. Electrode pads on the lower back send mild pulses to help reduce labour pain. The handheld unit is simple to use and can also help back pain after delivery. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew194
    },
    {
        id: 195,
        name: "Ozone Therapy Machine MOA0.6-AD",
        price: null,
        description: "Ozone Therapy Machine MOA0.6-AD is a medical ozone generator that makes ozone gas from oxygen for ozone therapy applications by trained practitioners, with a built in destructor to break down leftover ozone. The compact desktop unit has adjustable controls for clinic use. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew195
    },
    {
        id: 196,
        name: "Smart Tecar Therapy Machine",
        price: 189000,
        description: "Smart Tecar Therapy Machine is a 448 kHz radiofrequency tecar machine for physiotherapy pain relief and rehabilitation, including sports injuries and joint pain. CET mode treats softer surface tissue, and RET mode reaches deeper structures like tendons and joints. It comes with treatment heads of different sizes and touch screen control. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew196
    },
    {
        id: 197,
        name: "Ultra Shortwave Diathermy Therapy Machine XY-WGCDB-I (With Trolley)",
        price: null,
        description: "Ultra Shortwave Diathermy Therapy Machine XY-WGCDB-I with Trolley is an ultrashort wave diathermy unit on a mobile trolley. Capacitor electrodes create a radio frequency field around the treatment area, producing deep heat for pain, inflammation and soft tissue conditions. Touch control with multi level power settings. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew197
    },
    {
        id: 198,
        name: "Portable Body Massage Gun MN-01",
        price: 8500,
        description: "Portable Body Massage Gun MN-01 is a handheld percussion massager that gives rapid short pulses to muscles to ease soreness and stiffness after work or exercise. It is rechargeable and compact, with speed levels and interchangeable heads for different body areas. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew198
    },
    {
        id: 199,
        name: "Body Massager Gun JMQ-01 (Physio Gun)",
        price: 12000,
        description: "Body Massager Gun JMQ-01, also called Physio Gun, is a handheld percussion massage gun that taps muscles rapidly to relax stiffness and soreness after work or exercise. It is rechargeable, compact and easy to carry, with interchangeable massage heads for different body areas. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew199
    },
    {
        id: 200,
        name: "Konix Ultrasonography Gel 250ml",
        price: 350,
        description: "Konix Ultrasonography Gel 250ml is an ultrasound coupling gel for ultrasonography scans and ultrasound therapy. It removes air between the probe and skin for clear images and treatment, and cleans off skin and probe easily. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew200
    },
    {
        id: 201,
        name: "Array Piezo Plus Focused Shockwave Therapy Machine",
        price: null,
        description: "Array Piezo Plus Focused Shockwave Therapy Machine uses a piezoelectric array handpiece for focused shockwave therapy. High energy acoustic pulses concentrate at a deep focal point to treat chronic tendon problems, calcific deposits and soft tissue injuries. Precise energy delivery with no projectile wear parts. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew201
    },
    {
        id: 202,
        name: "Array Piezo Extracorporeal Shockwave Machine (Focus + Radial)",
        price: null,
        description: "Array Piezo Extracorporeal Shockwave Machine gives focused and radial shockwave in one unit. Focused mode reaches deep specific points, and radial mode treats larger shallow areas, for comprehensive musculoskeletal treatment in clinics. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew202
    },
    {
        id: 203,
        name: "SuperStar+ Shockwave Therapy Machine (Linear + Focus)",
        price: null,
        description: "SuperStar+ Shockwave Therapy Machine gives linear and focused piezoelectric shockwave in one unit. Linear mode treats larger areas with uniform energy, and focused mode concentrates energy on specific deep points, to relieve musculoskeletal pain non invasively. Three handpiece types set treatment depth, with saveable programs. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew203
    },
    {
        id: 204,
        name: "Acupuncture Points 3D Model",
        price: 5900,
        description: "Acupuncture Points 3D Model is a three dimensional human figure showing acupuncture points and meridians from all sides of the body. It is used for teaching and clinical reference in acupuncture training and practice. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew204
    },
    {
        id: 205,
        name: "Male Acupuncture Model",
        price: 6500,
        description: "Male Acupuncture Model is a male human body figure with marked acupuncture points and meridian lines on a stand. It is used in acupuncture schools and clinics to teach point location and meridian theory, and as a quick reference during treatment. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew205
    },
    {
        id: 206,
        name: "Acupuncture Machine for Home Use",
        price: null,
        description: "Acupuncture Machine for Home Use is a handheld electro-acupuncture device that sends mild electrical pulses to acupuncture points through electrode pads, without needles. It is used at home for pain relief and muscle relaxation, with adjustable intensity and a clear display. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew206
    },
    {
        id: 207,
        name: "Acupuncture Stimulator Machine KWD-808 III",
        price: null,
        description: "Acupuncture Stimulator Machine KWD-808 III is an 8 channel electro-acupuncture stimulator with digital readout. It sends adjustable low frequency pulses through needles or electrode pads to multiple acupuncture points at the same time. Used by acupuncturists and physiotherapists, with waveform modes and intensity control for each channel. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew207
    },
    {
        id: 208,
        name: "Home Ozone Therapy Machine",
        price: null,
        description: "Home Ozone Therapy Machine is a compact ozone generator that makes ozone gas from an oxygen source at adjustable concentration, for ozone therapy applications at home or in small clinics. For trained practitioners only. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew208
    },
    {
        id: 209,
        name: "Portable Ozone Therapy Machine MOP0.3-AD",
        price: null,
        description: "Portable Ozone Therapy Machine MOP0.3-AD is a portable medical ozone generator with built in ozone destructor. It makes ozone from oxygen through a double quartz glass electrode, with adjustable concentration from 2 to 91 ug/mL, turbo cooling fan and luer lock connectors. For trained practitioners only. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew209
    },
    {
        id: 210,
        name: "High Energy Pain Relief Electromagnetic PMST Neo Physiotherapy Machine",
        price: 850000,
        description: "PMST Neo Physiotherapy Machine is a high energy pulsed electromagnetic field therapy machine for pain relief and rehabilitation of muscles, joints and bones. The ring applicator treats the area without direct skin contact. Treatment is non-invasive and painless, so patients feel comfortable during the session. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew210
    },
    {
        id: 211,
        name: "Neuromuscular Electrical Stimulator Device",
        price: 250000,
        description: "Neuromuscular Electrical Stimulator Device sends controlled electrical pulses through skin electrodes to stimulate nerves and muscles. It is used for muscle re-education, strengthening weak muscles and pain relief in rehabilitation. Frequency, intensity and treatment time can be adjusted for each patient. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew211
    },
    {
        id: 212,
        name: "O3 Ozone Therapy Equipment",
        price: null,
        description: "O3 Ozone Therapy Equipment is a medical ozone generator that produces ozone gas from oxygen at adjustable concentration for ozone therapy use in clinics. For trained practitioners only. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew212
    },
    {
        id: 213,
        name: "Ozone Therapy Treatment Kit",
        price: null,
        description: "Ozone Therapy Treatment Kit is an ozone therapy set built around a medical ozone generator, with tube, connectors, stopcock and accessories for delivering ozone gas in clinic applications. For trained practitioners only. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew213
    },
    {
        id: 214,
        name: "Portable PMST-4 Physio Magneto Therapy Machine For Low Back Pain Relief",
        price: null,
        description: "Portable PMST-4 Physio Magneto Therapy Machine is a pulsed magneto therapy unit. A non contact ring applicator applies a strong pulsed electromagnetic field to the treatment area for musculoskeletal pain relief and rehabilitation, including low back pain. It has touch screen control and air and water cooling. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew214
    },
    {
        id: 215,
        name: "Biofeedback Pelvic Muscle Trainer",
        price: 65000,
        description: "Biofeedback Pelvic Muscle Trainer helps women strengthen pelvic floor muscles with guided Kegel exercise. Biofeedback with voice prompts and an LCD display shows exercise progress. It has train mode and test mode and is used for incontinence support and pelvic floor recovery. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew215
    },
    {
        id: 216,
        name: "Hospital using Ozone Therapy Device",
        price: null,
        description: "Hospital Ozone Therapy Device is a medical ozone generator for hospital and clinic use. It makes ozone from oxygen at adjustable concentration for ozone therapy applications. For trained practitioners only. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew216
    },
    {
        id: 217,
        name: "Mini Ozone Generator with Ozone Destructor Machine",
        price: null,
        description: "Mini Ozone Generator with Ozone Destructor is a compact ozone unit with a destructor that breaks down leftover ozone gas back to oxygen after use, for safer handling in ozone therapy setups. For trained practitioners only. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew217
    },
    {
        id: 218,
        name: "Home Use Shockwave Therapy Device For ED, Knee Joint Pain",
        price: 300000,
        description: "Home Use Shockwave Therapy Device is a small shockwave unit for ED treatment and joint pain such as knee pain. It sends low-intensity acoustic pulses into the tissue through a handheld applicator with gel. Intensity and frequency can be adjusted at home following the user guide. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew218
    },
    {
        id: 219,
        name: "Shockwave Ultrasound Therapy Machine",
        price: 460000,
        description: "Shockwave Ultrasound Therapy Machine combines shockwave therapy and therapeutic ultrasound in one portable unit. The therapist can use both therapies in one session for pain relief and rehabilitation. It comes with a shockwave handle and an ultrasound handle, with adjustable settings. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew219
    },
    {
        id: 220,
        name: "Tecar Ultrasound Shockwave Therapy Machine",
        price: 1050000,
        description: "Tecar Ultrasound Shockwave Therapy Machine gives three therapies in one machine: Tecar radiofrequency, shockwave and ultrasound. Clinics can treat soft tissue, tendon and joint problems with one unit. It has CET and RET Tecar modes, a radial shockwave handle with different tips and an ultrasound handle. Good for pain relief, sports injury recovery and rehabilitation. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew220
    },
    {
        id: 221,
        name: "Modified Shortwave Therapy CET RET Machine",
        price: 160000,
        description: "Modified Shortwave Therapy CET RET Machine is a capacitive and resistive radiofrequency diathermy unit. It creates deep heat inside tissue for pain relief and rehabilitation. CET and RET applicators let the therapist treat both surface tissue and deep muscle and joint problems. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew221
    },
    {
        id: 222,
        name: "Neuromuscular electrical stimulation interferential Current therapy device",
        price: null,
        description: "Neuromuscular Electrical Stimulation and Interferential Current Therapy Device is a clinic electrotherapy unit combining muscle stimulation for contraction and rehabilitation with interferential current therapy for deeper pain relief. Electrode pads, adjustable intensity and preset programs support daily clinic treatments. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew222
    },
    {
        id: 223,
        name: "Microwave Diathermy Therapy Machine",
        price: null,
        description: "Microwave Diathermy Therapy Machine applies microwave energy through applicators on adjustable arms to produce deep heat in tissue. It is used in physiotherapy for muscle pain, spasm and joint stiffness, with adjustable output and timer. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew223
    },
    {
        id: 224,
        name: "Dual Head Microwave Therapy Machine (IN-M250D)",
        price: null,
        description: "Dual Head Microwave Therapy Machine IN-M250D is a dual applicator microwave diathermy machine for deep tissue heating in physiotherapy. Two applicators can treat two areas or two patients, with wide and round panel options, continuous and modulated output modes and timer control. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew224
    },
    {
        id: 225,
        name: "Single Head Microwave Therapy Machine (IN-M250S)",
        price: null,
        description: "Single Head Microwave Therapy Machine IN-M250S is a microwave diathermy unit that applies 2,450 MHz energy for deep tissue heating and pain relief, for one patient at a time. It has a single applicator, continuous and intermittent output modes and timer control. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew225
    },
    {
        id: 226,
        name: "High Intensity Laserconn 30W Class 4 Laser Therapy For Pain Relief",
        price: 390000,
        description: "High Intensity Laserconn 30W Class 4 Laser Therapy machine is made for deep tissue pain relief. The strong near-infrared laser energy reaches deep below the skin to help muscle and joint pain and faster tissue recovery. High power means shorter treatment time, and power can be adjusted for each patient. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew226
    },
    {
        id: 227,
        name: "Jumper tens therapy device (JPD-ES210)",
        price: 4000,
        description: "Jumper TENS Therapy Device JPD-ES210 is a 3 in 1 electrotherapy device with TENS for pain relief, EMS for muscle conditioning and massage mode for relaxation. It has 41 programs, 15 intensity levels and 2 independent channels, so two body areas can be treated at the same time. The large display and body part selection make it easy to use at home. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew227
    },
    {
        id: 228,
        name: "Electromagnetic Shockwave Machine",
        price: 900000,
        description: "Electromagnetic Shockwave Machine sends pressure pulses into the painful area to support healing in tendons, muscles and joints. The electromagnetic generator is quiet and stable. Energy and frequency can be adjusted for each patient, and preset treatment suggestions help the therapist choose settings for different body parts. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew228
    },
    {
        id: 229,
        name: "Pelvic Floor Chair Therapy Strengthen Inner Muscles JONTE Hip",
        price: 600000,
        description: "Pelvic Floor Chair helps strengthen the inner pelvic floor muscles. The patient sits on the chair fully clothed, and electromagnetic pulses stimulate the pelvic floor muscles from below. It is used for pelvic floor weakness, recovery after delivery and urinary incontinence support. No probe is needed, and intensity can be adjusted. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew229
    },
    {
        id: 230,
        name: "Ultra Power Ultrasound Therapy Device",
        price: 380000,
        description: "Ultra Power Ultrasound Therapy Device uses therapeutic ultrasound for physiotherapy pain relief and rehabilitation. Sound waves are applied through the treatment head with gel to muscles and joints. It is a simple, trusted therapy for soft tissue pain, stiffness and recovery after injury. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew230
    },
    {
        id: 231,
        name: "Paraffin wax/ Paraffin Wax For Pain Management",
        price: 1200,
        description: "Paraffin Wax for Pain Management is refill wax for paraffin wax therapy. Melted in a wax warmer, the warm wax coats hands or feet to ease joint pain and stiffness and soften dry skin. The hand or foot is dipped to build wax layers, then wrapped to hold the heat. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew231
    },
    {
        id: 232,
        name: "Neuromuscular electrical stimulation device (EMS)",
        price: 85000,
        description: "Neuromuscular Electrical Stimulation Device, known as EMS, sends electrical pulses through skin electrodes to make muscles contract. It helps muscle strengthening and rehabilitation after injury or surgery, and supports muscle re-education during recovery. Intensity and programs can be adjusted. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew232
    },
    {
        id: 233,
        name: "Physical infrared bulb lamp (irr) 200W",
        price: 7000,
        description: "Physical Infrared Bulb Lamp IRR 200W gives focused infrared heat to a painful area to help relieve muscle pain and stiffness in physiotherapy and home care. The panel lamp design directs heat on one area, with a stable tabletop body. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew233
    },
    {
        id: 234,
        name: "Foot Drop FES Stimulator (XFT-2001D)",
        price: 350000,
        description: "Foot Drop FES Stimulator XFT-2001D is a wearable functional electrical stimulation system that helps foot drop patients lift the foot while walking, commonly after stroke. A foot switch triggers the stimulation at the right moment in the step. It has training mode and gait mode, a lightweight breathable cuff and a rechargeable lithium battery. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew234
    },
    {
        id: 235,
        name: "Ultrasound Gel/ Ultrasonic Gel",
        price: 1050,
        description: "Ultrasound Gel is a water based coupling gel used between the ultrasound head and skin. It removes air gaps so sound waves pass into the body for clear imaging and therapy treatment. Easy to wipe off after use in diagnostic ultrasound and physiotherapy ultrasound. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew235
    },
    {
        id: 236,
        name: "Vacuum Assisted Closure/ VAC Therapy Device",
        price: null,
        description: "Vacuum Assisted Closure VAC Therapy Device is a negative pressure wound therapy system. A sealed dressing and pump apply controlled suction to a wound to remove fluid and support healing, used for diabetic foot, pressure ulcers, surgical wounds and burns under medical supervision. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew236
    },
    {
        id: 237,
        name: "Vaginal Probe for Incontinence Stimulator / TENS / EMS",
        price: 3000,
        description: "Vaginal Probe for Incontinence Stimulator is an internal probe electrode that connects to a TENS or EMS incontinence stimulator. It delivers gentle pulses to pelvic floor muscles to help strengthen them and support bladder control training. This is an accessory and needs a stimulator unit to work. Washable and for single user use with water based gel. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew237
    },
    {
        id: 238,
        name: "800w Professional Diode Laser Hair Removal Machine",
        price: 1500000,
        description: "800W Professional Diode Laser Hair Removal Machine is made for fast and safe hair removal in beauty and skin clinics. It works with 755 nm, 808 nm and 1064 nm wavelengths, so different skin and hair types can be treated. The cooled handpiece tip protects the skin during treatment, and the large spot size covers big areas quickly. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew238
    },
    {
        id: 239,
        name: "CO2 Fractional Laser for Skin Resurfacing Anti-aging Treatment",
        price: 1900000,
        description: "CO2 Fractional Laser is a skin resurfacing machine for aesthetic clinics. It makes tiny treatment columns in the skin, so new healthy skin grows. It is used for scar treatment, wrinkle reduction and skin rejuvenation. The seven-joint arm moves easily over the treatment area, and the touch screen makes control simple. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew239
    },
    {
        id: 240,
        name: "Cervical Traction CT-850",
        price: null,
        description: "Cervical Traction CT-850 is a cervical traction add on device for a traction table system. Neck wedges and a head pad gently stretch the neck to relieve pain, relax muscle spasm and decompress cervical structures. It works with the ET800 traction unit and traction table, sold separately. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew240
    },
    {
        id: 241,
        name: "Smart Tecar Deep Tissue Therapy Machine",
        price: 120000,
        description: "Smart Tecar Deep Tissue Therapy Machine is a 448 kHz radiofrequency diathermy unit that creates deep heat inside tissue. It is used for pain relief, muscle recovery and joint problems in physiotherapy clinics. CET and RET modes treat surface and deep tissue with monopolar handpieces. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew241
    },
    {
        id: 242,
        name: "Extracorporeal Shockwave Therapy",
        price: 600000,
        description: "Extracorporeal Shockwave Therapy Machine sends acoustic pressure waves from outside the body into painful tendons and muscles. It is commonly used for plantar fasciitis, tennis elbow, shoulder pain and other tendon problems. Energy and frequency are adjustable, and different applicator tips can be used for different body parts. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew242
    },
    {
        id: 243,
        name: "Leg Traction Brace",
        price: 1200,
        description: "Leg Traction Brace is a skin traction kit for the leg. The padded strap liner wraps the leg and connects to a traction cord and weight, applying a gentle pulling force to align the leg and reduce pain and spasm after injury, under professional guidance. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew243
    },
    {
        id: 244,
        name: "Foot Massage Machine",
        price: 30000,
        description: "Foot Massage Machine is an electric air compression massager that wraps the leg and foot area. Gentle squeezing massage helps relax tired legs and feet after long standing, work or exercise, and supports comfortable circulation at home. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew244
    },
    {
        id: 245,
        name: "Electrolysis Laser Hair Removal Machine For Commercial Use",
        price: null,
        description: "Electrolysis Laser Hair Removal Machine for Commercial Use is a professional diode laser hair removal machine for salons and clinics. The cooled handpiece and touch screen support fast treatment of face and body areas for long lasting hair reduction. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew245
    },
    {
        id: 246,
        name: "Cervical Neck Traction Device",
        price: 4500,
        description: "Cervical Neck Traction Device is an inflatable neck traction collar. A hand pump fills the air chambers to gently stretch the neck and relieve neck pain, stiffness and pressure. It is soft, foldable and portable for home use under professional guidance. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew246
    },
    {
        id: 247,
        name: "Electric Infrared Heating Knee Brace",
        price: 5500,
        description: "Electric Infrared Heating Knee Brace wraps around the knee and gives electric heat therapy for knee pain, stiffness and arthritis comfort at home. The strap design holds it securely on the knee while you rest. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew247
    },
    {
        id: 248,
        name: "Red Light Therapy Machine R96",
        price: null,
        description: "Red Light Therapy Machine R96 is an infrared light therapy lamp for physical therapy. Warm infrared light is applied to a body area to help relieve muscle and joint pain and stiffness, with a stable tabletop body and remote control. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew248
    },
    {
        id: 249,
        name: "Digital Therapy Machine ST 688",
        price: null,
        description: "Digital Therapy Machine ST 688 is a small digital TENS pulse massager for home pain relief and muscle relaxation on the neck, back, waist, arms and legs. It has 8 therapy modes, LCD display, adjustable intensity and 4 electrode pads. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew249
    },
    {
        id: 250,
        name: "Shoulder Brace for Rotator Cuff",
        price: 6000,
        description: "Shoulder Brace for Rotator Cuff is an adjustable compression shoulder support with wide straps across the chest and arm. It gives compression, warmth and stability to the shoulder joint during daily activity, recovery and sport. The brace fits left or right shoulder and adjusts easily with hook and loop straps. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew250
    },
    {
        id: 251,
        name: "Shoulder Brace for Tendonitis",
        price: 6000,
        description: "Shoulder Brace for Tendonitis is an adjustable compression shoulder support with wide straps across the chest and arm. It gives compression, warmth and stability to the shoulder joint during daily activity, recovery and sport. The brace fits left or right shoulder and adjusts easily with hook and loop straps. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew251
    },
    {
        id: 252,
        name: "Shoulder Brace Bursitis",
        price: 6000,
        description: "Shoulder Brace for Bursitis is an adjustable compression shoulder support with wide straps across the chest and arm. It gives compression, warmth and stability to the shoulder joint during daily activity, recovery and sport. The brace fits left or right shoulder and adjusts easily with hook and loop straps. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew252
    },
    {
        id: 253,
        name: "3 in 1 Multifunctional Focused Shockwave Therapy Machine",
        price: 500000,
        description: "3 in 1 Multifunctional Focused Shockwave Therapy Machine is a combined therapy unit built around focused shockwave. Focused shockwave concentrates energy at a deep point in the tissue, so it is used for deep pain relief, sports injuries and ED therapy. Energy can be adjusted for each patient. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew253
    },
    {
        id: 254,
        name: "ESTW Shockwave Therapy Machine for ED Physical Therapy",
        price: 400000,
        description: "ESTW Shockwave Therapy Machine is a low-intensity shockwave unit used in men's health clinics for erectile dysfunction therapy, and also for physical therapy pain relief. It is applied externally on the skin with coupling gel. Energy and frequency can be adjusted for each patient. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew254
    },
    {
        id: 255,
        name: "Compression shoulder brace sports",
        price: 6000,
        description: "Shoulder Brace for Sports is an adjustable compression shoulder support with wide straps across the chest and arm. It gives compression, warmth and stability to the shoulder joint during daily activity, recovery and sport. The brace fits left or right shoulder and adjusts easily with hook and loop straps. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew255
    },
    {
        id: 256,
        name: "ice pack for knee pain",
        price: 12000,
        description: "Ice Pack for Knee Pain is a reusable gel cold pack shaped for the knee. After chilling in the freezer, it gives cold therapy to reduce swelling and numb knee pain after injury or exercise. Use a cloth barrier on skin and apply for about 15 to 20 minutes at a time. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew256
    },
    {
        id: 257,
        name: "Wrap around ice pack for knee",
        price: 50000,
        description: "Wrap Around Ice Pack for Knee is a reusable gel pack that wraps around the whole knee for cold therapy after injury, surgery or exercise. It helps reduce pain and swelling. The gel stays flexible when frozen, and adjustable straps give compression and a secure fit. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew257
    },
    {
        id: 258,
        name: "Cold Compression Therapy System for Thigh & Leg",
        price: 50000,
        description: "Cold Compression Therapy System for Thigh and Leg circulates cold water through a leg cuff with air compression. It helps pain and swelling relief and faster recovery after injury, surgery or sport. The cuff wraps the thigh and leg, and the cooler unit gives continuous cold therapy at home or in clinic. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew258
    },
    {
        id: 259,
        name: "Cold Compression Therapy System for Neck",
        price: 50000,
        description: "Cold Compression Therapy System for Neck gives cold therapy shaped for the neck and shoulders. It helps relieve neck pain, stiffness and headache. The reusable design has an adjustable fit for comfortable use at home. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew259
    },
    {
        id: 260,
        name: "Cold Compression Therapy System for Head",
        price: 50000,
        description: "Cold Compression Therapy System for Head gives cold therapy around the head to relieve headache, migraine and head pain. The wrap design gives gentle cooling and compression for comfortable home use. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew260
    },
    {
        id: 261,
        name: "Cold Compression Therapy System for Ankle",
        price: 50000,
        description: "Cold Compression Therapy System for Ankle circulates ice cold water from the cooler unit through a shaped ankle cuff, with gentle compression. It helps reduce pain and swelling after injury, sprain or surgery, and supports sports recovery. The cuff wraps the ankle securely, so cold therapy stays on the right area. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew261
    },
    {
        id: 262,
        name: "Cold Compression Therapy System for Back",
        price: 50000,
        description: "Cold Compression Therapy System for Back circulates ice cold water from the cooler unit through a shaped back cuff, with gentle compression. It helps reduce pain and swelling after injury, sprain or surgery, and supports sports recovery. The cuff wraps the back securely, so cold therapy stays on the right area. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew262
    },
    {
        id: 263,
        name: "Cold Compression Therapy System for Hand",
        price: 50000,
        description: "Cold Compression Therapy System for Hand circulates ice cold water from the cooler unit through a shaped hand cuff, with gentle compression. It helps reduce pain and swelling after injury, sprain or surgery, and supports sports recovery. The cuff wraps the hand securely, so cold therapy stays on the right area. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew263
    },
    {
        id: 264,
        name: "Cold Compression Therapy System for Elbow",
        price: 50000,
        description: "Cold Compression Therapy System for Elbow circulates ice cold water from the cooler unit through a shaped elbow cuff, with gentle compression. It helps reduce pain and swelling after injury, sprain or surgery, and supports sports recovery. The cuff wraps the elbow securely, so cold therapy stays on the right area. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew264
    },
    {
        id: 265,
        name: "Cold Compression Therapy System for Shoulder",
        price: 50000,
        description: "Cold Compression Therapy System for Shoulder circulates ice cold water from the cooler unit through a shaped shoulder cuff, with gentle compression. It helps reduce pain and swelling after injury, sprain or surgery, and supports sports recovery. The cuff wraps the shoulder securely, so cold therapy stays on the right area. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew265
    },
    {
        id: 266,
        name: "Cold Compression Therapy System for Knee",
        price: 50000,
        description: "Cold Compression Therapy System for Knee circulates ice cold water from the cooler unit through a shaped knee cuff, with gentle compression. It helps reduce pain and swelling after injury, sprain or surgery, and supports sports recovery. The cuff wraps the knee securely, so cold therapy stays on the right area. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew266
    },
    {
        id: 267,
        name: "Portable cryotherapy machine cost",
        price: 280000,
        description: "Portable Cryotherapy Machine applies very cold therapy to a small body area for injury recovery, swelling and pain relief. The portable design makes it easy to move between treatment rooms and use in clinics, sports and rehabilitation centres. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew267
    },
    {
        id: 268,
        name: "Cryotherapy Machine for Knee",
        price: null,
        description: "Cryotherapy Machine for Knee is a cold compression therapy system with a knee cuff. Cold water circulates through the cuff with gentle compression to reduce knee pain and swelling after injury, surgery or sport. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew268
    },
    {
        id: 269,
        name: "Cryotherapy machine for home",
        price: null,
        description: "Cryotherapy Machine for Home is a home cold compression therapy system for pain and swelling relief after injury or exercise. The cooler unit circulates cold water through a body cuff with gentle compression, for home and clinic use. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew269
    },
    {
        id: 270,
        name: "Electric Massager Machine for Lower Back Pain",
        price: null,
        description: "Electric Massager Machine for Lower Back Pain is a handheld percussion massage gun that gives rapid pulses to relax lower back and body muscles. Compact and rechargeable, it helps ease muscle tension and stiffness at home. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew270
    },
    {
        id: 271,
        name: "Body Massager Vibration Machine",
        price: 12000,
        description: "Body Massager Vibration Machine is a handheld percussion massager that gives rapid pulses to relax tired muscles in the back, shoulder, waist and legs at home. It is rechargeable with a digital display, adjustable speed and interchangeable massage heads. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew271
    },
    {
        id: 272,
        name: "Vibrating Body Massager with LED Lighting",
        price: 1200,
        description: "Vibrating Body Massager with LED Lighting is a dolphin shaped handheld massage hammer. It vibrates and taps muscles to relax stiffness and soreness in the back, waist and legs, with a long handle to reach the back and LED light feature. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew272
    },
    {
        id: 273,
        name: "TENS Unit Electrode Lead Wires (Pin Type)",
        price: 500,
        description: "TENS Unit Electrode Lead Wires Pin Type are replacement lead wires connecting a TENS or EMS unit to pin type electrode pads. They carry the stimulation pulses to the pads. A useful spare for clinics and home users. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew273
    },
    {
        id: 274,
        name: "Handheld Body Massager",
        price: 2200,
        description: "Handheld Body Massager is an electric vibration massager with a long handle to reach the back, shoulder, waist and legs. It helps relax tired muscles and stiffness at home, with interchangeable massage heads. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew274
    },
    {
        id: 275,
        name: "Dolphin Infrared Body Massager",
        price: 1200,
        description: "Dolphin Infrared Body Massager is a dolphin shaped handheld massage hammer with infrared light function and interchangeable massage heads. It vibrates and taps muscles for relaxation and pain relief on the back, waist, legs and feet, with a long handle for easy reach. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew275
    },
    {
        id: 276,
        name: "Digital Therapy Machine",
        price: 120000,
        description: "Digital Therapy Machine is a small digital pulse therapy device for home use. It sends gentle electrical pulses through electrode pads for pain relief and muscle relaxation. Intensity can be adjusted, and the portable size makes it easy to use anywhere. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew276
    },
    {
        id: 277,
        name: "Permanent Laser Hair Removal Machine White",
        price: 8000,
        description: "Laser Hair Removal Machine is a handheld IPL hair removal device for face and body areas such as underarms, legs and bikini line. Regular sessions help long lasting hair reduction and smoother skin at home. Protective glasses are included in the photo set. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew277
    },
    {
        id: 278,
        name: "9 Volt Rechargeable Battery",
        price: 500,
        description: "9 Volt Rechargeable Battery is a Sony Ni-MH rechargeable battery in standard 9V size, for TENS units, multimeters and other 9V devices. Rechargeable power saves cost compared with single use batteries. Use a compatible charger. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew278
    },
    {
        id: 279,
        name: "Vacuum Assisted Closure (VAC)/ VAC Therapy Device",
        price: null,
        description: "Vacuum Assisted Closure VAC Therapy Device is a compact negative pressure wound therapy unit with pump, canister and pressure gauge. Controlled suction through a sealed dressing removes wound fluid and supports healing under medical supervision. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew279
    },
    {
        id: 280,
        name: "Portable Cervical Traction",
        price: 3200,
        description: "Portable Cervical Traction is a sleeping cervical traction kit with head halter, frame, pulley and weight bag. Lying down, the weight gently stretches the neck to relieve neck pain, stiffness and pressure. Use under professional guidance. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew280
    },
    {
        id: 281,
        name: "Tynor G-26 Cervical Traction Device",
        price: 3800,
        description: "Tynor G-26 Cervical Traction Device is a sitting cervical traction kit. A head halter with pulley and weight gently pulls the neck upward while the patient sits, to relieve neck pain and pressure. It is used at home and in clinics under professional guidance. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew281
    },
    {
        id: 282,
        name: "Paraffin Wax for Wax Machine",
        price: 450,
        description: "Paraffin Wax for Wax Machine is refill wax blocks melted in a paraffin wax bath for hand and foot heat therapy. Warm wax layers hold heat on joints and skin, helping stiffness, arthritis discomfort and dry skin in physiotherapy and spa care. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew282
    },
    {
        id: 283,
        name: "IFT + FACIAL Stimulator for Bell\u2019s Palsy",
        price: 50000,
        description: "IFT + Facial Stimulator is a combination electrotherapy unit with interferential therapy for pain relief and a facial stimulation mode used in Bell's palsy rehabilitation under professional guidance. The handheld unit has a clear display, adjustable intensity and electrode pads for treatment. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew283
    },
    {
        id: 284,
        name: "Ultrasound gel for cavitation machine price in Bangladesh.",
        price: 500,
        description: "Ultrasound Gel for Cavitation Machine is a water based conductive gel used with ultrasonic cavitation and body contouring machines. It lets sound waves pass from the machine head into the skin and reduces friction during treatment. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew284
    },
    {
        id: 285,
        name: "TENS+EMS Electric Muscle Stimulator Rechargeable",
        price: 18000,
        description: "TENS+EMS Electric Muscle Stimulator is a small rechargeable unit that sends mild electrical pulses through skin electrode pads. TENS mode is used for pain relief, and EMS mode makes muscles contract for training and recovery. Intensity can be adjusted, and the portable size suits home use. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew285
    },
    {
        id: 286,
        name: "Philips Infrared Light Therapy Lamp",
        price: 8200,
        description: "Philips Infrared Light Therapy Lamp gives warm infrared heat to a body area to help relieve muscle pain and stiffness. The tabletop lamp has an adjustable tilt head and focused treatment area, with no UV light. Suitable for home and clinic heat therapy. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew286
    },
    {
        id: 287,
        name: "Tynor Pelvic Traction Kit with Weight Bag",
        price: 3600,
        description: "Tynor Pelvic Traction Kit with Weight Bag applies a gentle pulling force to the lower spine for lower back pain. The kit includes a traction belt, pulley and a weight bag that can be filled to adjust the force. It is used lying down at home or in clinic under professional guidance. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew287
    },
    {
        id: 288,
        name: "STABILIZER Pressure Biofeedback",
        price: 22000,
        description: "Stabilizer Pressure Biofeedback is a physiotherapy training tool with an air filled pressure cell, gauge and inflation bulb. It shows small pressure changes during exercise, helping train deep core and neck muscles and check spinal movement control. The cell is placed under the abdomen, lower back or neck during guided exercise. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew288
    },
    {
        id: 289,
        name: "Computerized Wall Mounted Traction Unit",
        price: 115000,
        description: "Computerized Wall Mounted Traction Unit applies a controlled pulling force to the cervical and lumbar spine to relieve neck and back pain. The motorised pull and digital control of force and time make treatment steady and safe. The wall mounted design saves clinic floor space. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew289
    },
    {
        id: 290,
        name: "Portable Neck Traction",
        price: 8000,
        description: "Portable Neck Traction is an electric cervical traction collar for home use. It gently stretches and supports the neck to relieve pressure and neck and shoulder pain. The handheld controller adjusts the traction, and the collar design is lightweight and portable. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew290
    },
    {
        id: 291,
        name: "Yoga | Gym Ball Spike | Yoga ball spike at lowest",
        price: 1500,
        description: "Yoga Gym Ball Spike is a large spiky exercise ball for yoga, balance and core training. The soft spikes give a gentle massage feeling during exercise and stretching. A hand pump is included for inflation. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew291
    },
    {
        id: 292,
        name: "Goniometer Set \u2013 6 Pcs Plastic Ruler with Lather Case",
        price: 4500,
        description: "Goniometer Set is a 6 piece plastic ruler set in a leather case for measuring joint range of motion and body angles. Physiotherapists use it in assessment and rehabilitation to check joint movement progress. The set includes rulers with 360 degree and 180 degree scales for large and small joints. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew292
    },
    {
        id: 293,
        name: "Prostate Treatment",
        price: 30000,
        description: "Prostate Treatment device is a desktop therapy unit used under professional guidance for prostate related discomfort. The compact unit has a digital display and a treatment probe. Please consult your doctor before use, as prostate problems need proper medical diagnosis and treatment. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew293
    },
    {
        id: 294,
        name: "Portable Mini Traction",
        price: 10000,
        description: "Portable Mini Traction is an electric air lumbar traction belt for home use. The belt inflates with an auto pump to gently stretch and support the lower back, helping relieve back pressure and pain. The remote control makes inflation simple. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew294
    },
    {
        id: 295,
        name: "Body Sport Medicine Ball BD",
        price: 2000,
        description: "Body Sport Medicine Ball is a solid rubber weighted exercise ball for strength, power and core training, and for rehabilitation exercise. It is used for throws, rotational movements and controlled lifting, with a textured grip surface and low bounce. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew295
    },
    {
        id: 296,
        name: "Physical Therapy Balance Disc",
        price: 2000,
        description: "Physical Therapy Balance Disc is an inflatable stability cushion that creates an unstable surface for balance, coordination and core training. It can be used standing, seated, or under hands and knees in physiotherapy and home exercise. Firmness adjusts by air inflation. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew296
    },
    {
        id: 297,
        name: "Laser Therapy Watch for Normal Blood Pressure",
        price: 20000,
        description: "Laser Therapy Watch is a wrist watch style low level laser device. Red laser diodes on the underside shine low level laser light on the wrist skin, with a timer display and simple buttons. It is not a replacement for blood pressure medicine or medical advice. Please continue your doctor's treatment. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew297
    },
    {
        id: 298,
        name: "Sports Elbow Brace Elbow Support",
        price: null,
        description: "Sports Elbow Brace is an elastic elbow support sleeve giving compression and stability during sport and daily activity. It is used for tennis elbow, mild elbow pain and injury prevention, and fits left or right arm. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew298
    },
    {
        id: 299,
        name: "Pelvic Floor Muscles Exerciser",
        price: 18000,
        description: "Pelvic Floor Muscles Exerciser is an electrical stimulation device that helps women and men exercise and strengthen pelvic floor muscles. Gentle pulses make the muscles contract and relax, supporting bladder control training and recovery after childbirth. Intensity can be adjusted on the handheld unit. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew299
    },
    {
        id: 300,
        name: "Pelvic Stimulator Device",
        price: 15000,
        description: "Pelvic Stimulator Device is an electrical stimulation unit that makes pelvic floor muscles contract and relax. It supports pelvic floor training and bladder control exercise at home, with adjustable intensity on the handheld controller. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew300
    },
    {
        id: 301,
        name: "Portable Cervical Traction Unit for Traction Therapy",
        price: 100000,
        description: "Portable Cervical Traction Unit gently stretches the neck to relieve neck pain, stiffness and pressure. The lightweight portable design is suitable for home use, and the traction level can be adjusted for comfort. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew301
    },
    {
        id: 302,
        name: "Toenail Laser Therapy",
        price: 10000,
        description: "Toenail Laser Therapy device is a small home light therapy unit for fungal toenail care. It clips over the toe and applies laser light to the nail area. For severe or spreading nail infection, please consult a doctor. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew302
    },
    {
        id: 303,
        name: "3-in-1 Electronic Acupuncture Pen (3 Heads)",
        price: 1500,
        description: "3-in-1 Electronic Acupuncture Pen sends mild electrical pulses to acupuncture points on the skin without needles. It comes with 3 interchangeable heads for different body areas and adjustable intensity, for pain relief and muscle relaxation at home. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew303
    },
    {
        id: 304,
        name: "Tens Socks for Peripheral Neuropathy",
        price: 3000,
        description: "TENS Socks for Peripheral Neuropathy are conductive socks that connect to a TENS or EMS unit and deliver mild pulses to the feet without sticky pads. They are used to help manage foot pain and support circulation comfort. Reusable and washable. This is an accessory and needs a TENS or EMS unit to work. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew304
    },
    {
        id: 305,
        name: "Prostate Treatment Device for Man",
        price: 20000,
        description: "Prostate Treatment Device for Man is a desktop therapy instrument used under professional guidance. Please consult your doctor before use, as enlarged prostate and prostate problems need proper medical diagnosis and treatment. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew305
    },
    {
        id: 306,
        name: "Digital Hand Dynamometer Grip Strength Measurement Meter",
        price: 7000,
        description: "Digital Hand Dynamometer measures hand grip strength with a digital display. It is used in physiotherapy and rehabilitation to check hand recovery progress, and in sports and fitness testing. The handheld meter captures the peak grip value automatically. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew306
    },
    {
        id: 307,
        name: "Hydrocollator Stationary Mobile Heating Unit with 6 Standard",
        price: 270000,
        description: "Hydrocollator Heating Unit with 6 Standard Packs keeps moist heat packs hot and ready for clinic use. The stainless steel water bath holds a constant therapeutic temperature with thermostat control. Packs are taken out and applied with a cover for muscle tension, spasm and pain. The mobile unit moves easily on casters and needs no plumbing. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew307
    },
    {
        id: 308,
        name: "Tropical Stimulator Machine (TENS+EMS+IFT) EM-9000",
        price: 50000,
        description: "EM-9000 Stimulator Machine combines TENS, EMS and interferential therapy in one portable unit for pain treatment and muscle training. The handheld device has a large display, preset programs and adjustable intensity, and is used in clinics and home rehabilitation. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew308
    },
    {
        id: 309,
        name: "Shockwave Therapy Machine \u2013 Focus + Radial",
        price: 400000,
        description: "Shockwave Therapy Machine with Focus and Radial gives two shockwave types in one machine. Radial shockwave treats surface muscles and tendons. Focused shockwave reaches deep joint and tendon problems. So one clinic unit can treat both shallow and deep conditions, with adjustable energy and frequency. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew309
    },
    {
        id: 310,
        name: "EMS Physiotherapy Device (Electronic Muscle Stimulator)",
        price: 12000,
        description: "EMS Physiotherapy Device sends small electrical pulses through adhesive electrode pads to make muscles contract. It is used in physiotherapy for muscle rehabilitation and keeping weak muscles active when normal exercise is hard. Intensity and programs can be adjusted. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew310
    },
    {
        id: 311,
        name: "Medical Diagnostic Reflex Hammer Kit (5 pcs in a set)",
        price: 2500,
        description: "Medical Diagnostic Reflex Hammer Kit is a 5 piece neurological examination set for doctors, nurses and medical students. It is used to test tendon reflexes and nerve responses. The set comes in a storage case with stainless steel instruments. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew311
    },
    {
        id: 312,
        name: "Ozone Therapy Machine for Back Pain Patient",
        price: 200000,
        description: "Ozone Therapy Machine is a medical ozone generator for pain therapy, including back pain treatment by trained practitioners. It produces ozone from oxygen at adjustable concentration. The compact desktop unit is made for continuous clinic use with internal cooling. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew312
    },
    {
        id: 313,
        name: "TENS + EMS Therapy Machine EV-806A",
        price: 12000,
        description: "TENS + EMS Therapy Machine EV-806A gives two therapies in one small battery device: TENS for pain relief and EMS for muscle stimulation and rehabilitation. Two independent channels let you treat two areas at the same time, with adjustable pulse settings and LCD display. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew313
    },
    {
        id: 314,
        name: "Foot Drop Treatment",
        price: 50000,
        description: "Foot Drop Treatment system uses functional electrical stimulation to help lift the foot during walking for people with foot drop after stroke or nerve injury. Electrodes stimulate the leg muscles at the right time in the step, supporting walking practice and muscle re-education. The kit comes in a carry case with electrodes and accessories. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew314
    },
    {
        id: 315,
        name: "Shockwave Therapy Machine for ED",
        price: 295000,
        description: "Shockwave Therapy Machine for ED is a clinic shockwave unit with an electromagnetic generator. It uses radial pressure waves for ED therapy and musculoskeletal pain treatment. Energy and frequency are set on the machine and applied through the handpiece with coupling gel. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew315
    },
    {
        id: 316,
        name: "Kegel Vaginal Balls",
        price: 800,
        description: "Kegel Vaginal Balls are weighted silicone balls used to exercise and strengthen pelvic floor muscles, for postpartum recovery and bladder control support. The set has graduated sizes for step by step training, with retrieval cords. Clean with warm water and mild soap. Stop and see a doctor if you feel pain. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew316
    },
    {
        id: 317,
        name: "Kegel Exercise Kit",
        price: 3500,
        description: "Kegel Exercise Kit is a pelvic floor trainer that helps women exercise and strengthen pelvic floor and hip muscles by squeezing the device between the thighs. Regular training supports bladder control and recovery after childbirth. It is compact and simple to use at home. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew317
    },
    {
        id: 318,
        name: "Tynor Silicone Gel Heel Cushion",
        price: 1200,
        description: "Tynor Silicone Gel Heel Cushion is a pair of soft silicone heel pads that cushion the heel inside your shoes and spread pressure while walking or standing. The gel has a softer central spot under the heel, an anatomical shape and a grid pattern that absorbs shock. The slim profile fits most shoes. Sizes S to XL by shoe size. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew318
    },
    {
        id: 319,
        name: "Pelvic Pain Home Treatment for Female",
        price: 15000,
        description: "Pelvic Pain Home Treatment device for women is a home electrical stimulation unit that uses mild pulses to help manage pelvic pain and train pelvic floor muscles. Intensity can be adjusted. If pelvic pain continues, please see a doctor, as pelvic pain has many causes. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew319
    },
    {
        id: 320,
        name: "Corner Chair Child",
        price: 4000,
        description: "Corner Chair for Child is a padded floor chair with back and side support in a corner shape. It helps a child with weak trunk control sit upright safely during therapy, play and feeding. The wide base keeps the chair stable on the floor. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew320
    },
    {
        id: 321,
        name: "Spike gym ball / Physio Ball",
        price: 950,
        description: "Spike Gym Ball Physio Ball is a large spiky exercise ball for yoga, pilates, balance and rehabilitation exercise. The soft spikes give grip and gentle sensory feedback during training and stretching. A hand pump is included for inflation. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew321
    },
    {
        id: 322,
        name: "Tynor Oac Lumbo \u2013 Tynor (OAC) Lumbo Sacral Support L02",
        price: 1150,
        description: "Tynor OAC Lumbo Sacral Support L02 is a lumbosacral belt that supports the lower back and helps posture in back pain. The wide elastic belt with double pull straps gives firm compression and can be worn discreetly under clothing during daily work. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew322
    },
    {
        id: 323,
        name: "Tynor Cool Pack H11",
        price: 580,
        description: "Tynor Cool Pack H11 is a reusable cold therapy pack for pain and swelling after injury, sprain or strain. The gel filling stays flexible even when frozen, inside a leak-proof pouch. It comes with a fabric cover and elastic strap, so you can fix it on the painful area hands-free without direct ice contact on skin. Sizes Regular and Large. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew323
    },
    {
        id: 324,
        name: "Tynor Cervical Pillow Regular B08",
        price: 1750,
        description: "Tynor Cervical Pillow Regular B08 is a contoured sleeping pillow that supports the head and neck in their natural curve, helping you sleep with better neck posture. It is made of high-density PU foam with a removable, washable breathable cover, and suits people with neck stiffness or strain. Universal size. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew324
    },
    {
        id: 325,
        name: "Tynor Back Rest Full I46",
        price: 2150,
        description: "Tynor Back Rest Full I46 is a full back support cushion for chairs and car seats. Its contoured high-density PU foam supports the whole back and helps maintain a better sitting posture during long hours at a desk or while driving. An adjustable elastic strap with buckle fixes it to the seat, and the plush cover is removable and washable. Universal size. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew325
    },
    {
        id: 326,
        name: "Tynor Anklet Comfeel D25",
        price: null,
        description: "Tynor Anklet Comfeel D25 is a pair of mild compression anklets for weak or mildly painful ankles, for everyday wear and sport. The airy nylon and spandex knit is breathable and stretchable, with a soft heel area, and fits easily inside shoes. Sizes S to XXL. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew326
    },
    {
        id: 327,
        name: "TYNOR Ankle Support (Neoprene)",
        price: 1099,
        description: "Tynor Ankle Support (Neoprene) J12 gives support, compression and controlled immobilization for a weak or injured ankle, including sprains, swelling and protection from ankle rollover during sport. The neoprene wrap design has a stabilizing splint, open heel, anti-slip inner surface and hook-and-loop closure, and can be used on either ankle. Universal size. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew327
    },
    {
        id: 328,
        name: "Tynor Cure abdominal support (L size)",
        price: 1050,
        description: "Tynor Cure Abdominal Support is a 9 inch abdominal belt that supports the abdomen after surgery or delivery and in abdominal weakness. The breathable elastic has flexible side stiffeners that stop the belt from rolling, with a broad hook-and-loop closure, and it stays discreet under clothing. Sizes S to XXL. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew328
    },
    {
        id: 329,
        name: "Tynor Knee Cap Pair(Relieves Pain, Support, Uniform Compression)",
        price: 450,
        description: "Tynor Knee Cap Pair is a pair of mild compression knee caps that give warmth and support for knee pain and weakness in daily activity. The breathable knit has a soft area over the kneecap and stretches for a comfortable fit. Sizes S to XXXL. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew329
    },
    {
        id: 330,
        name: "Tynor Soft Cervical Collar B-01 (Firm Density)",
        price: 860,
        description: "Tynor Soft Cervical Collar B-01 Firm Density is a soft foam neck collar that gives mild support and limits neck movement. It is used for cervical pain, stiffness and post injury support. The cotton cover and ventilation holes keep it comfortable, with hook and loop closure for easy fitting. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew330
    },
    {
        id: 331,
        name: "Pouch Arm \u2013 Buy Pouch Arm Sling Tropical Belt",
        price: 650,
        description: "Pouch Arm Sling Tropical is a Tynor pouch style sling that supports the forearm and hand after arm, wrist or shoulder injury, keeping the arm rested against the body. The breathable tropical fabric suits hot weather, with an adjustable shoulder strap. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew331
    },
    {
        id: 332,
        name: "Tynor \u2013 Universal",
        price: 550,
        description: "Tynor Universal is a universal wrist and hand support that wraps around the wrist and palm for compression and support. It helps weak or painful wrists during daily work and recovery, and adjusts easily with hook and loop straps. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew332
    },
    {
        id: 333,
        name: "Tynor Wrist Splint",
        price: 850,
        description: "Tynor Wrist Splint immobilizes and supports the wrist in sprains, strains, fracture aftercare and wrist pain, and can be used on either hand. It has a malleable aluminium splint that can be shaped to your wrist, a cotton-elastic body, thumb opening and hook-and-loop straps. Sizes S to XL. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew333
    },
    {
        id: 334,
        name: "Tynor Knee Immobilizer D-11",
        price: 1920,
        description: "Tynor Knee Immobilizer D-11 is a 14 inch rigid knee brace that immobilizes the knee after injury or surgery, holding the leg in slight flexion while it heals. It has anatomical aluminium splints in a 3-layer PU foam body, a wrap design with hook-and-loop straps and a patella strap. Sizes S to XXL. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew334
    },
    {
        id: 335,
        name: "Tynor Knee support",
        price: 1880,
        description: "Tynor Knee Support is a hinged knee brace with an open patella design and adjustable straps. It gives compression, warmth and side stability for weak, painful or mildly unstable knees during daily activity and recovery. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew335
    },
    {
        id: 336,
        name: "Tynor Taylor\u2019s Brace Short",
        price: 3490,
        description: "Tynor Taylor's Brace Short is a thoracolumbar back brace that supports the thoracic and pelvic regions and limits spinal bending in back conditions and posture problems. It uses aluminium splints bonded in PU foam with a three-point pressure design, shoulder straps, an abdominal panel and foam padding. Regular and Plus sizes, Short style. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew336
    },
    {
        id: 337,
        name: "Tynor Contoured Support",
        price: 1550,
        description: "Tynor Contoured L.S. Support A-07 is a lumbosacral belt for lower back pain and posture support, shaped for a contoured fit around the waist. It has 4 removable aluminium splints, an ethafoam back pad, breathable monofilament elastic and double-pull straps with hook-and-loop closure. Sizes S to XXL. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew337
    },
    {
        id: 338,
        name: "Tynor Ortho Heating Pad",
        price: 1870,
        description: "Tynor Ortho Heating Pad is an electric heat therapy pad for muscle and joint pain and stiffness at home. It has 3 temperature settings, auto shut-off for safety, a detachable cord, water-repellent surface, elastic strap and soft fabric cover. Sizes Standard and XL. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew338
    },
    {
        id: 339,
        name: "Relax Tone Spin Body Massager",
        price: 950,
        description: "Relax Tone Spin Body Massager is a handheld electric massager with rotating massage heads to relax sore muscles in the back, shoulder, arms and legs at home. Interchangeable heads suit different body areas. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew339
    },
    {
        id: 340,
        name: "SDZ II Acupuncture needle Stimulator 6 Channel",
        price: 7000,
        description: "SDZ II Acupuncture Needle Stimulator is a 6 channel electro-acupuncture unit. It sends adjustable low frequency pulses through acupuncture needles or skin electrodes, with up to 6 outputs at once. It has continuous, intermittent and dense-disperse wave modes, adjustable frequency and intensity, and works on battery or AC adapter. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew340
    },
    {
        id: 341,
        name: "Tens Ems Ware \u2013 TENS / EMS Ware",
        price: 250,
        description: "TENS EMS Lead Wire set connects a TENS or EMS unit to electrode pads, carrying stimulation pulses for pain relief and muscle stimulation. A practical spare or replacement cable for clinic and home electrotherapy units. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew341
    },
    {
        id: 342,
        name: "Mini Massager",
        price: 1100,
        description: "Mini Massager is a compact rechargeable massage gun for relaxing tired muscles at home, office or travel. It gives rapid percussion pulses with interchangeable heads for different body areas, in a small portable body. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew342
    },
    {
        id: 343,
        name: "Multi functional LASER Therapy Unit",
        price: 85000,
        description: "Multi Functional Laser Therapy Unit is a low level laser therapy machine for pain relief, arthritis, soft tissue injuries and rehabilitation. It uses red and near-infrared laser beams through two probes. Treatment is painless and simple to operate in clinics and at home under guidance. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew343
    },
    {
        id: 344,
        name: "MINI TENS+MS COMBO",
        price: 4500,
        description: "Mini TENS+MS Combo is a compact desktop electrotherapy unit with two therapies: TENS for pain relief and MS muscle stimulation to make muscles contract for training and rehabilitation. It has simple control knobs and electrode outputs for clinic and home use. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew344
    },
    {
        id: 345,
        name: "Tensust \u2013 Tens+UST Combo",
        price: 12500,
        description: "Tensust TENS+UST Combo is a clinic combination therapy machine with two treatments in one unit: TENS electrical stimulation for pain relief and ultrasound therapy for deep tissue treatment. The desktop unit has separate controls and timer for both functions, with an ultrasound applicator and TENS electrodes. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew345
    },
    {
        id: 346,
        name: "Mini Muscle Stimulator MS/EST",
        price: 4000,
        description: "Mini Muscle Stimulator MS/EST is a compact desktop electrical stimulator. It sends mild pulses through electrode pads to make muscles contract, for muscle training, rehabilitation and pain relief. Controls adjust the stimulation for each patient. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew346
    },
    {
        id: 347,
        name: "All \u2013 Laser, Ift, Tens, Ms, UST, Deep Heat",
        price: 55000,
        description: "All in One Laser, IFT, TENS, MS, UST and Deep Heat machine gives six physiotherapy treatments from one unit: laser therapy, interferential therapy, TENS, muscle stimulation, ultrasound therapy and deep heat. One machine saves clinic space and covers most daily pain relief and rehabilitation treatments. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew347
    },
    {
        id: 348,
        name: "SWD 300W PORTABLE",
        price: 16000,
        description: "SWD 300W Portable is a portable shortwave diathermy machine for physiotherapy clinics. It produces deep heat in body tissues using high frequency radio waves, helping pain, muscle spasm and stiffness. Pad electrodes are applied over the treatment area, with adjustable output and treatment timer. Supplied by Physiocare BD, Dhaka, with delivery, installation and training support in all 64 districts and 24-month warranty on machines.",
        image: imgNew348
    },
    {
        id: 349,
        name: "Portable TENS",
        price: 3500,
        description: "Portable TENS is a compact TENS unit in a carry bag for drug free pain relief at home and in clinics. Mild electrical pulses through skin pads help reduce back, neck, joint and muscle pain. Intensity can be adjusted with simple control knobs. Supplied by Physiocare BD, Dhaka, with delivery to all 64 districts.",
        image: imgNew349
    }
];

const productLinks = buildProductLinks(products, categories);

const Products = () => {
    return (
        <div className="products-page">
            <div className="page-header">
                <div className="container">
                    <h1>Physiotherapy Machines Price in Bangladesh</h1>
                    <p>349 machines and equipment, most with listed prices, 24-month warranty, installation and training support and delivery to all 64 districts</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="products-intro">
                        <p>
                            Looking for physiotherapy machines price in Bangladesh? Physiocare BD supplies
                            physiotherapy machines and rehabilitation equipment to
                            hospitals, clinics, physiotherapists and individual patients across Bangladesh,
                            from our office at BMA Bhaban, 15/2 Topkhana Road, Dhaka-1000.
                            Our range covers electrotherapy machines such as TENS, EMS and interferential
                            units, ultrasound and shockwave therapy machines, traction units, infrared
                            lamps, therapy beds, exercise equipment and anatomy models.
                        </p>
                        <p>
                            Prices are shown with each product below, and the price list by equipment type is under the category links. To order
                            or ask about a product, tap Inquire Now and our sales team will confirm
                            availability on WhatsApp. See our{" "}
                            <a href="/shipping-info">shipping information</a> and{" "}
                            <a href="/return-policy">return policy</a>, or{" "}
                            <a href="/contact">contact us</a> for help choosing the right equipment.
                        </p>
                        <p>
                            Physiotherapy equipment should be selected and used under the guidance of a
                            qualified physiotherapist or medical professional. Please read our{" "}
                            <a href="/disclaimer">disclaimer</a> before ordering.
                        </p>
                    </div>
                    <div className="category-browse">
                        <h2>Browse by Equipment Type</h2>
                        <ul>
                            {categories.map((category) => (
                                <li key={category.slug}>
                                    <Link to={`/products/${category.slug}`}>{category.name} Price in Bangladesh</Link>
                                    <span> ({category.productIds.length} products, {category.priceRange})</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="price-list">
                        <h2>Physiotherapy Machine Price List in Bangladesh by Type</h2>
                        <table className="price-table">
                            <thead>
                                <tr><th>Equipment type</th><th>Products</th><th>Price range</th></tr>
                            </thead>
                            <tbody>
                                {categories.map((category) => (
                                    <tr key={category.slug}>
                                        <td><Link to={`/products/${category.slug}`}>{category.name}</Link></td>
                                        <td>{category.productIds.length}</td>
                                        <td>{category.priceRange}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <p className="price-note">
                            Ranges are the lowest and highest listed prices in each category, including
                            accessories and furniture. A few products are priced on request. Message us on
                            WhatsApp at +8801818758882 to confirm the current price and availability. Machines come with a 24-month warranty and installation and training support, and we deliver to all 64 districts of Bangladesh.
                        </p>
                    </div>
                    <div className="products-grid">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} link={productLinks.get(product.id)?.path} />
                        ))}
                    </div>

                    <div className="catalog-note">
                        <p>Buying for a clinic, hospital or in bulk?</p>
                        <p className="sub-note">Call us on +8801818758882 or message on WhatsApp for a special business price.</p>
                    </div>
                    <div className="catalog-note">
                        <p>Don't see what you're looking for?</p>
                        <p className="sub-note">We have a vast inventory. Contact us for specific requirements.</p>
                    </div>

                    <div className="products-faq">
                        <h2>Physiotherapy Equipment Prices and Buying Questions</h2>
                        {productFaqs.map((faq, index) => (
                            <div key={index} className="faq-item">
                                <h3>{faq.question}</h3>
                                <p>{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style jsx>{`
        .page-header {
          background-color: var(--bg-light);
          padding: 4rem 0;
          text-align: center;
          border-bottom: 1px solid #e2e8f0;
        }
        .page-header h1 {
          font-size: 3rem;
          color: var(--text-dark);
          margin-bottom: 0.5rem;
        }
        .page-header p {
          color: var(--secondary);
          font-size: 1.2rem;
        }
        .products-intro {
          max-width: 820px;
          margin: 0 auto 3rem;
          color: var(--text-light);
          line-height: 1.7;
        }
        .products-intro p { margin-bottom: 1rem; }
        .products-intro a { color: var(--primary-dark); font-weight: 600; }
        .price-list { max-width: 900px; margin: 0 auto 3rem; overflow-x: auto; }
        .price-list h2 { color: var(--text-dark); margin-bottom: 1.25rem; text-align: center; }
        .price-table { width: 100%; border-collapse: collapse; border: 1px solid #e2e8f0; }
        .price-table th, .price-table td { text-align: left; padding: 0.8rem 1rem; border-bottom: 1px solid #e2e8f0; font-size: 0.98rem; }
        .price-table th { background: var(--bg-light); color: var(--text-dark); }
        .price-table td { color: var(--text-light); }
        .price-table a { color: var(--primary-dark); font-weight: 600; }
        .price-note { margin-top: 1rem; color: var(--text-light); line-height: 1.7; }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }
        .category-browse {
          max-width: 820px;
          margin: 0 auto 3rem;
        }
        .category-browse h2 {
          color: var(--text-dark);
          margin-bottom: 1rem;
          text-align: center;
        }
        .category-browse ul {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem 1.5rem;
          justify-content: center;
          padding: 0;
        }
        .category-browse a { color: var(--primary-dark); font-weight: 600; }
        .category-browse span { color: var(--text-light); }
        .products-faq {
          max-width: 820px;
          margin: 4rem auto 0;
        }
        .products-faq h2 {
          color: var(--text-dark);
          margin-bottom: 1.5rem;
          text-align: center;
        }
        .products-faq .faq-item { margin-bottom: 1.75rem; }
        .products-faq h3 { color: var(--text-dark); margin-bottom: 0.5rem; }
        .products-faq p { color: var(--text-light); line-height: 1.7; }
        .catalog-note {
          text-align: center;
          background: var(--primary-light);
          padding: 3rem;
          border-radius: var(--radius);
          border: 1px solid var(--primary-light);
        }
        .catalog-note p {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--primary-dark);
        }
        .catalog-note .sub-note {
          font-size: 1rem;
          font-weight: 400;
          margin-top: 0.5rem;
        }
      `}</style>
        </div>
    );
};

export default Products;
