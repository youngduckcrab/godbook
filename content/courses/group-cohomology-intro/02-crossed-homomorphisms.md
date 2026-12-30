---
title: 교차 준동형과 H¹
summary: 1차 코호몰로지를 교차 준동형으로 읽는다. 반직곱의 여부분군, 평행이동을 더한 작용의 고정점, 확대를 고정하는 자기동형이 모두 교차 준동형으로 적힌다는 것을 증명하고, 순환군의 1차 코호몰로지를 구하며, 불변원과 1차 코호몰로지를 잇는 완전열을 모든 군에서 얻는다.
concepts: [crossed-homomorphism, crossed-homomorphisms-and-complements, affine-actions-and-fixed-points, automorphisms-fixing-an-extension, first-cohomology-of-a-cyclic-group, low-degree-exact-sequence, first-cohomology-examples]
---

[[crossed-homomorphism|교차 준동형]]은 $f(gh) = f(g) + g\,f(h)$를 만족하는 함수입니다. 1단원의 말로는 $1$-코사이클이고, 준동형의 조건에 작용이 끼어든 것입니다. $ga - a$ 꼴의 뻔한 교차 준동형으로 나눈 몫이 $H^1(G, A)$입니다. 이 단원은 이 군이 어디에서 나타나는지를 먼저 보고, 그다음 계산합니다.

교차 준동형은 세 곳에서 나타납니다. [[crossed-homomorphisms-and-complements|교차 준동형과 여부분군]]에서는 반직곱 $A \rtimes H$ 안에 $H$를 다른 방식으로 넣는 방법이 교차 준동형이고, 켤레인 것을 같은 것으로 보면 $H^1(H, A)$의 원소가 됩니다. [[affine-actions-and-fixed-points|아핀 작용과 고정점]]에서는 원소를 움직인 다음 평행이동을 더하는 작용이 교차 준동형으로 정해지고, 고정점이 있는지를 코호몰로지류가 말해 줍니다. [[automorphisms-fixing-an-extension|확대를 고정하는 자기동형]]에서는 정규부분군과 몫군에서 모두 항등인 자기동형이 교차 준동형으로 적힙니다. 세 경우 모두 뻔한 교차 준동형은 자리를 옮겨 없앨 수 있는 것에 대응합니다.

계산은 순환군에서 시작합니다. [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]는 생성원에서의 값 하나로 정해지고, 유한 순환군에서는 노름이 $0$인 원소만, 무한 순환군에서는 모든 원소가 그 값이 될 수 있습니다.

[[low-degree-exact-sequence|불변원과 1차 코호몰로지의 완전열]]은 불변원을 취할 때 끊어진 자리를 $H^1$로 잇습니다. 한 번에 원소 하나의 원상만 잡으면 되므로 이 완전열은 모든 군에서 성립합니다. 더 높은 차수까지 이어지는 긴 완전열에서는 코사슬 전체의 원상이 필요해서 가정이 붙는데, 여기서는 그런 가정이 없습니다.

끝으로 [[first-cohomology-examples|1차 코호몰로지의 계산]]에서 부호를 바꾸는 작용, 자명한 작용, 자리를 돌리는 작용을 다룹니다. 이면체군에서 반사가 한 종류인지 두 종류인지가 $H^1$의 원소의 개수로 나타나는 것을 볼 수 있습니다.
