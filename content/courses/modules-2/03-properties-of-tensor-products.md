---
title: 텐서곱의 성질
summary: 텐서곱의 자리를 바꾸고 괄호를 옮기며, 직합과 텐서곱을 바꾸고, 텐서곱에서 나가는 준동형을 준동형의 가군으로 옮긴다. 완전열에 텐서곱을 하면 오른쪽은 지켜지고 왼쪽은 깨질 수 있음을 증명한다. 텐서가 0이 되는 조건을 유한 개의 등식으로 적고, 텐서곱으로 가군의 스칼라를 다른 환으로 넓히고 가환 대수끼리 곱한다.
concepts:
  - symmetry-and-associativity-of-tensor-product
  - tensor-product-and-direct-sums
  - tensor-hom-adjunction
  - right-exactness-of-tensor-product
  - vanishing-of-tensors
  - extension-of-scalars
  - tensor-product-and-fractions
  - tensor-product-of-commutative-algebras
---

앞 단원에서 텐서곱을 만들고 몇 가지를 직접 계산했습니다. 이 단원에서는 텐서곱을 다른 구성과 맞물려 쓰는 규칙을 모읍니다. 방법은 늘 같습니다. 원하는 준동형을 쌍선형사상으로 먼저 만들고, 등식은 순수 텐서처럼 텐서곱을 생성하는 원소에서 확인합니다.

첫 규칙은 [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]입니다. $M \otimes_R N$과 $N \otimes_R M$, $(M \otimes_R N) \otimes_R P$와 $M \otimes_R (N \otimes_R P)$는 동형이고, 이 동형사상은 가군 사이의 준동형과도 맞습니다. 세 가군의 텐서곱은 세 자리 선형사상을 준동형으로 바꾸어 줍니다. 다만 $M \otimes_R M$ 안에서 $x \otimes y$와 $y \otimes x$는 보통 다른 원소입니다.

[[tensor-product-and-direct-sums|텐서곱과 직합]]은 분배법칙입니다. 직합을 조각마다 나누어 텐서곱을 계산할 수 있고, 무한집합 $X$ 위의 자유 가군과 $N$의 텐서곱은 $X$에서 $N$으로 가는 유한 받침 함수의 가군이 됩니다. 앞 단원에서 본 것처럼 텐서곱은 단사를 깨뜨릴 수 있지만, 자유 가군과의 텐서곱은 단사와 완전열을 보존합니다.

[[tensor-hom-adjunction|텐서곱과 준동형 가군의 수반]]은 $M \otimes_R N$에서 나가는 준동형을 $M$에서 준동형의 가군 $\operatorname{ModHom}_R(N, P)$로 가는 준동형으로 바꿉니다. 두 변수의 함수에 변수를 하나씩 넣는 것과 같은 일입니다.

[[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]은 완전열 $M' \to M \to M'' \to 0$에 $N$을 텐서곱해도 완전하다는 정리입니다. 몫가군의 텐서곱은 텐서곱의 몫가군이라는 뜻이고, 핵이 무엇으로 생성되는지까지 알려 줍니다. 그래서 두 가군의 생성원과 관계식을 알면 텐서곱의 생성원과 관계식을 행렬로 적을 수 있습니다. 왼쪽 끝에 $0$이 있어도 그쪽의 완전성은 지켜지지 않을 수 있습니다.

텐서 $x_1 \otimes y_1 + \cdots + x_n \otimes y_n$이 $0$인지는 겉모양으로 알기 어렵습니다. [[vanishing-of-tensors|텐서가 0이 되는 조건]]은 $x_k$들이 $M$을 생성할 때 그 까닭이 늘 유한 개의 등식으로 적힌다는 정리입니다. $x_k$들이 $M$을 생성하지 않으면 원소를 유한 개 더해야 할 수 있습니다. 텐서가 $M \otimes_R N$에서는 $0$인데 더 작은 부분가군과의 텐서곱에서는 $0$이 아닐 수 있는 까닭도 여기서 보입니다.

뒤의 세 항목은 텐서곱으로 환을 바꿉니다. [[extension-of-scalars|스칼라의 확대]]는 환 준동형 $R \to S$를 써서 $R$-가군 $M$에서 $S$-가군 $S \otimes_R M$을 만듭니다. 생성원과 관계식은 그대로 두고 계수만 $S$에서 읽는 것과 같으므로, 제시 행렬이 있으면 성분을 $S$로 옮기는 것으로 계산이 끝납니다.

[[tensor-product-and-fractions|텐서곱과 분수가군]]은 $S$가 분수환인 경우입니다. 이때 스칼라의 확대는 이미 아는 분수가군이고, 단사가 깨지지 않습니다. 준동형의 가군과 분수가군을 바꿀 수 있는지도 여기서 다룹니다. 유한 표시라는 조건이 공통 분모를 찾는 데 쓰입니다.

마지막으로 $M$과 $N$이 가환 대수이면 텐서곱에도 곱셈이 있습니다. [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]은 두 대수를 함께 받아들이는 가장 일반적인 가환 대수입니다. 다항식환의 몫으로 적힌 대수에서는 계수를 바꾼 같은 관계식으로 계산되고, $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$처럼 두 체의 텐서곱이 정역도 아닌 경우가 생깁니다.
