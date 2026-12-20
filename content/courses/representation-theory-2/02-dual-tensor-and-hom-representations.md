---
title: 쌍대 표현, 텐서곱 표현, Hom 표현
summary: "1단원의 쌍대공간과 텐서곱을 표현에 옮겨, 이미 아는 표현에서 쌍대 표현, 텐서곱 표현, 선형사상 공간 위의 표현을 만들고 그 지표가 각각 켤레, 곱, χ_W 와 χ_V 의 켤레의 곱임을 보인다. 얽힘 사상의 공간이 선형사상 공간 위의 표현의 불변 벡터의 공간이라는 것으로 그 차원이 지표의 내적임을 증명한다. 끝으로 쌍대와 동형인 표현을 지표가 실숫값인 것으로 가르고, 텐서곱 제곱을 대칭 제곱과 교대 제곱으로 나누어 S₃, A₄, S₄ 에서 계산한다."
concepts:
  - dual-representation
  - tensor-product-of-representations
  - hom-representation
  - dimension-of-intertwining-maps
  - self-dual-representations
  - symmetric-and-alternating-squares
  - tensor-product-examples
---

유한군의 표현론 강의 전체와 이 강의 1단원을 먼저 읽는다고 가정합니다. 특히 앞 강의의 [[character-of-a-representation|표현의 지표]], [[character-determines-representation|지표가 표현을 정한다]], [[dimension-of-fixed-vectors|불변 벡터의 공간의 차원]]과, 1단원의 [[dual-map|쌍대사상]], [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]], [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]을 씁니다. 스칼라는 앞 강의처럼 $\mathbb{C}$입니다.

[[dual-representation|쌍대 표현]]은 $V$ 위의 표현에서 쌍대공간 $V^\vee$ 위의 표현을 만듭니다. $g$를 $\rho(g)$의 쌍대사상이 아니라 $\rho(g^{-1})$의 쌍대사상으로 보내야 하는데, 쌍대사상이 합성의 순서를 뒤집기 때문입니다. 쌍대사상은 대각합을 바꾸지 않으므로 지표는 $g^{-1}$에서의 값, 곧 원래 지표의 켤레입니다. 그래서 쌍대 표현은 기약성을 지키고, 이중 쌍대 사상은 $V$와 $V^{\vee\vee}$ 사이의 표현의 동형사상이 됩니다.

[[tensor-product-of-representations|표현의 텐서곱]]은 두 표현에서 $g$를 $\rho(g) \otimes \rho'(g)$로 보내는 표현을 만들고, 그 지표는 두 지표의 곱입니다. 지표가 표현을 정하므로 지표의 곱의 계산 법칙이 그대로 표현의 동형으로 옮겨집니다. 텐서곱은 자리를 바꾸어도, 묶는 순서를 바꾸어도 동형이고, 직합에 분배되며, 쌍대를 취하는 것과 바뀝니다. 한쪽이 $1$차원이면 텐서곱은 앞 강의의 "1차원 지표를 곱한 표현"과 동형입니다. 차원이 곱해지므로 기약 표현 둘의 텐서곱은 기약이 아닐 수 있습니다.

[[hom-representation|선형사상 공간 위의 표현]]은 선형사상 $T : V \to W$를 $\rho'(g) \circ T \circ \rho(g^{-1})$로 옮깁니다. 이 작용에서 움직이지 않는 $T$는 정확히 얽힘 사상이고, 지표는 $\chi_W$와 $\chi_V$의 켤레의 곱이며, 1단원의 표준 동형사상 $V^\vee \otimes W \to L(V, W)$는 쌍대 표현과의 텐서곱에서 이 표현으로의 표현의 동형사상입니다. 앞의 두 사실을 합치면 [[dimension-of-intertwining-maps|얽힘 사상의 공간의 차원]]이 나옵니다. $V$에서 $W$로의 얽힘 사상의 공간의 차원은 불변 벡터의 공간의 차원이므로 지표의 평균이고, 그것은 내적 $\langle \chi_W, \chi_V \rangle_G$이며 $\langle \chi_V, \chi_W \rangle_G$와도 같습니다. 앞 강의가 행렬 성분으로 증명한 지표의 직교 관계와 그것으로 센 기약 성분의 개수를, 얽힘 사상의 공간이라는 하나의 대상으로 다시 읽을 수 있습니다.

[[self-dual-representations|쌍대와 동형인 표현]]은 쌍대 표현의 지표 공식을 거꾸로 읽은 것입니다. 표현이 쌍대와 동형인 것은 지표의 값이 모두 실수일 때이고, $1$차원이면 값이 $\pm 1$일 때입니다. 원소 $g$가 $g^{-1}$과 켤레이면 모든 지표의 $g$에서의 값이 실수이고, 거꾸로 모든 기약 지표가 실숫값이면 열 직교 관계에 의해 모든 원소가 역원과 켤레입니다. 대칭군은 $\sigma^{-1}$과 $\sigma$의 순환형이 같아서 이 조건을 만족하고, $A_4$는 만족하지 않습니다.

표현을 자기 자신과 텐서곱하면 자리 바꾸기가 생기고, [[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]은 1단원의 [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]가 $G$-불변이라는 것으로 $V \otimes V$를 두 부분표현으로 나눕니다. 두 지표는 $\tfrac{1}{2}\bigl(\chi_V(g)^2 \pm \chi_V(g^2)\bigr)$이어서 $\chi_V$만으로 정해지고, 각 켤레류의 원소를 제곱하면 어느 켤레류로 가는지만 알면 지표표에서 바로 계산됩니다. [[tensor-product-examples|텐서곱 표현의 분해 예]]는 이렇게 $S_3$, $A_4$, $S_4$의 기약 표현의 텐서곱 제곱과 그 두 조각을 기약 지표의 합으로 적습니다.
