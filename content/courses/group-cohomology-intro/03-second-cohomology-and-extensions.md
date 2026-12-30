---
title: H² 와 군의 확대
summary: 아벨군을 핵으로 갖는 군의 확대를 정의하고, 단면에서 나오는 인자계로 확대마다 2차 코호몰로지류를 정한다. 류가 확대를 동치까지 가려낸다는 것을 증명하고, 당기기와 밀기와 바에르 합, 유한 순환군의 확대, 중심 확대의 교환자 쌍을 다룬 뒤 확대의 동치와 군의 동형을 구별한다.
concepts: [extension-with-abelian-kernel, factor-set-of-an-extension, extension-from-a-factor-set, second-cohomology-classifies-extensions, operations-on-extension-classes, extensions-of-a-finite-cyclic-group, commutator-pairing-of-a-central-extension, equivalence-versus-isomorphism-of-extensions]
---

정규부분군 $A$와 몫군 $Q$에서 큰 군을 되찾는 일을 합니다. [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]에서는 $A$가 아벨군이면 켤레 작용이 $Q$의 작용으로 내려와 $A$가 $Q$-가군이 된다는 것을 봅니다. 그다음 $Q$의 원소마다 큰 군에서 대표를 하나씩 뽑습니다. 뽑는 함수를 단면이라 하고, 준동형일 것은 요구하지 않습니다. 대표끼리 곱했을 때 어긋나는 양이 [[factor-set-of-an-extension|확대의 인자계]]이며, 큰 군의 결합법칙 때문에 인자계는 2-코사이클입니다. 대표를 바꾸면 인자계는 2-코경계만큼 달라지므로 확대마다 $H^2(Q, A)$의 원소가 하나 정해집니다.

거꾸로 2-코사이클이 있으면 순서쌍의 곱을 그것으로 고쳐 군을 만들 수 있습니다. [[extension-from-a-factor-set|인자계로 만든 확대]]가 이 구성이고, 두 방향을 합치면 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]를 얻습니다. 류가 같은 것과 동치인 것이 같고, 모든 류가 나타나며, 류 $0$의 자리에는 반직곱이 있습니다. $H^2(Q, A)$에는 덧셈도 있고 유도 사상도 있으므로 이것들이 확대에서 무엇인지 물을 수 있습니다. [[operations-on-extension-classes|당긴 확대, 민 확대, 바에르 합]]이 그 답입니다.

뒤의 세 항목은 이 정리를 씁니다. [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]는 생성원의 원상을 $n$제곱한 원소 하나로 정해지고, 그 원소를 노름만큼 바꾸어도 같은 확대이므로 $H^2$가 불변원을 노름의 상으로 나눈 몫군이 됩니다. 원소가 $8$개인 $D_4$와 $Q_8$이 이 계산에서 나란히 나옵니다. [[commutator-pairing-of-a-central-extension|중심 확대의 교환자 쌍]]은 $Q$가 아벨군일 때 큰 군의 교환자를 $Q$의 두 원소의 함수로 읽은 것이고, 큰 군이 아벨군인지를 류에서 알아냅니다.

끝으로 [[equivalence-versus-isomorphism-of-extensions|확대의 동치와 가운데 군의 동형]]이 다르다는 것을 봅니다. 확대는 양 끝의 이름까지 정해 둔 것이므로, 군만 알고 싶으면 $A$와 $Q$의 자기동형 가운데 작용과 맞는 짝으로 류를 옮긴 것을 같은 것으로 보아야 합니다. 원소가 소수 $p$개인 두 군의 확대는 류로는 $p$가지이지만 군으로는 두 가지입니다.
