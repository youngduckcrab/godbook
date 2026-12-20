---
title: 쌍대공간과 텐서곱
summary: 체 F 위의 유한차원 벡터공간에서 쌍대공간 V^∨ 와 쌍대기저, 이중 쌍대 사상 V → V^∨∨ 가 동형사상이라는 것, 쌍대사상 T^∨ 와 그 행렬이 전치행렬이라는 것을 증명한다. 쌍선형사상을 정의해 기저 쌍 위의 값으로 정해진다는 것을 보이고, 텐서곱 V ⊗ W 를 V^∨ × W^∨ 위의 쌍선형 범함수 전체로 정의해 그 기저 b_i ⊗ c_j 와 차원, 보편 성질을 증명한다. 이어서 선형사상의 텐서곱 P ⊗ Q 와 그 대각합 tr P · tr Q, 동형사상 V^∨ ⊗ W ≅ L(V, W) 와 양쪽에서 곱하는 사상의 대각합, 복소수 위에서 V ⊗ V 를 대칭 텐서와 교대 텐서로 나누는 분해를 다룬다.
concepts:
  - dual-space
  - dual-map
  - bilinear-map-over-a-field
  - tensor-product-of-vector-spaces
  - universal-property-of-tensor-product
  - tensor-product-of-linear-maps
  - tensor-product-and-linear-maps
  - symmetric-and-alternating-tensors
---

다항식환과 체 강의의 [[vector-space-over-a-field|체 위의 벡터공간]], [[basis-over-a-field|체 위의 기저와 좌표]], [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 복소 선형대수 강의의 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]], 유한군의 표현론 강의 1단원의 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]과 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]을 먼저 읽는다고 가정합니다. 이 단원은 표현을 다루지 않고, 마지막 항목을 빼면 체 $F$는 아무 체이며, 벡터공간은 주로 유한차원입니다.

[[dual-space|쌍대공간과 쌍대기저]]는 벡터공간 $V$에서 $F$로의 선형사상, 곧 선형 범함수 전체 $V^\vee$를 정의합니다. 기저 $b_1, \dots, b_n$이 있으면 "$k$번째 좌표를 읽는" 범함수 $b_k^\vee$들이 $V^\vee$의 기저가 되므로 $V^\vee$의 차원은 $V$와 같습니다. 같은 항목은 선형사상의 공간 $L(V, W)$의 차원이 $\dim V \cdot \dim W$라는 것도 보입니다. 하지만 $b_k^\vee$는 $b_k$ 하나가 아니라 기저 전체로 정해지므로, 이 기저로 $V$와 $V^\vee$를 맞대는 동형사상은 기저를 바꾸면 달라질 수 있습니다. 반면 벡터 $v$를 "범함수를 넣으면 $f(v)$를 내놓는 것"으로 보는 이중 쌍대 사상 $\eta_V : V \to V^{\vee\vee}$는 기저 없이 정의되고, 유한차원에서 동형사상입니다.

[[dual-map|쌍대사상]]은 선형사상 $T : V \to W$를 범함수 쪽으로 옮긴 $T^\vee : W^\vee \to V^\vee$, $T^\vee(g) = g \circ T$입니다. 방향이 거꾸로 되고 합성의 순서도 뒤집힙니다. 쌍대기저로 적으면 $T^\vee$의 행렬은 $T$의 행렬의 전치행렬이고, 그래서 대각합도 같습니다.

[[bilinear-map-over-a-field|쌍선형사상]]은 두 벡터를 받아 한쪽을 고정할 때마다 다른 쪽에 대해 선형인 함수입니다. 두 일차결합의 값은 항끼리 모두 짝지은 값의 합이므로, 쌍선형사상은 기저의 쌍 $(b_i, c_j)$에서의 값으로 정해지고 그 값은 아무렇게나 줄 수 있습니다. 그래서 $V \times W$ 위의 쌍선형 범함수 전체는 $\dim V \cdot \dim W$차원입니다. 실수와 $\mathbb{R}^n$에서는 선형대수 3 의 [[quadratic-form|쌍선형 형식]]과 같은 말입니다.

[[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]은 이 두 항목을 합칩니다. $V \otimes W$를 $V^\vee \times W^\vee$ 위의 쌍선형 범함수 전체로 정의하고, 벡터의 곱 $v \otimes w$는 $(f, g)$를 $f(v)g(w)$로 보내는 범함수로 정합니다. 기저 $b_i \otimes c_j$를 얻고 차원이 $\dim V \cdot \dim W$임을 보이며, 두 공간의 차원이 모두 $2$ 이상이면 $v \otimes w$ 꼴이 아닌 원소가 있다는 것도 확인합니다. [[universal-property-of-tensor-product|텐서곱의 보편 성질]]은 텐서곱의 쓰임새를 말합니다. $V \times W$에서의 쌍선형사상과 $V \otimes W$에서의 선형사상은 순수 텐서 $v \otimes w$에서의 값을 통해 하나씩 짝지어지므로, 텐서곱에서 나가는 선형사상은 순수 텐서에서의 값을 쌍선형으로 정해 주기만 하면 만들어집니다.

[[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]은 보편 성질의 첫 쓰임입니다. 선형사상 $P : V \to V_1$, $Q : W \to W_1$이 있으면 $(v, w)$를 $Pv \otimes Qw$로 보내는 것이 쌍선형이므로, 순수 텐서의 앞자리를 $P$로, 뒷자리를 $Q$로 보내는 선형사상 $P \otimes Q$가 하나로 정해집니다. 이 사상은 합성과 항등을 지키고, 그 대각합은 두 대각합의 곱 $\operatorname{tr} P \cdot \operatorname{tr} Q$입니다. 표현의 텐서곱의 지표가 두 지표의 곱이 되는 것은 이 등식에서 나옵니다.

[[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]은 범함수 $f$와 벡터 $w$로 "$f$로 재고 그만큼 $w$를 늘이는" 사상을 만들어, 동형사상 $\kappa_{V,W} : V^\vee \otimes W \to L(V, W)$를 얻습니다. 이 동형 아래에서 $P^\vee \otimes Q$는 $T$를 $Q \circ T \circ P$로 보내는 사상이 되므로, 이 사상의 대각합도 $\operatorname{tr} P \cdot \operatorname{tr} Q$입니다. 같은 항목에서 두 자리를 바꾸는 동형사상 $s_{V,W} : V \otimes W \to W \otimes V$와 $F \otimes V \cong V$도 정합니다.

[[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]는 복소수 위에서 $V \otimes V$를 자리 바꾸기 $s$가 그대로 두는 대칭 텐서 전체 $\operatorname{Sym}^2 V$와 부호를 바꾸는 교대 텐서 전체 $\wedge^2 V$로 나눕니다. 나누는 식에 $\tfrac{1}{2}$이 들어가므로 이 항목만 $\mathbb{C}$에서 진술합니다. 두 부분공간의 기저와 차원을 구하고, $P \otimes P$가 두 부분공간을 각각 자기 안으로 보낸다는 것을 보입니다.
