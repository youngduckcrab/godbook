---
title: ℝ³ 의 외적과 프레네 틀
summary: ℝ³ 의 두 원소의 외적을 성분으로 정의하고, 쌍선형성과 교대성, 행렬식과의 관계, 직교성, 라그랑주 항등식, 직교행렬로 옮긴 외적, 곡선 둘의 외적의 미분을 증명한다. 정규직교 기저의 양의 방향을 열로 만든 행렬의 행렬식으로 정한다. 곡률이 늘 양수인 3번 연속미분가능한 정칙 곡선에 주법벡터, 종법벡터, 프레네 틀과 열률을 정의하고, 프레네–세레 공식을 반대칭행렬을 오른쪽에서 곱하는 행렬 꼴로 증명하며, 열률이 늘 0 인 것과 곡선이 한 평면 위에 놓이는 것이 같음을 보이고, 나선과 모멘트 곡선의 프레네 틀을 계산한다.
concepts:
  - cross-product
  - positively-oriented-orthonormal-basis
  - frenet-frame
  - torsion-of-a-curve
  - frenet-serret-formulas
  - torsion-zero-iff-planar
  - examples-of-frenet-frame
---

이 단원의 앞의 두 항목은 선형대수의 행렬식과 직교행렬, 다변수 해석학의 곡선의 미분만 쓰고, 이 강의의 앞 단원의 항목은 쓰지 않습니다. 뒤의 다섯 항목은 이 두 항목 위에 1단원의 정칙 곡선과 다시 매기기, 2단원의 곡률과 강체 운동을 씁니다.

[[cross-product|외적]]은 $\mathbb{R}^3$의 두 원소 $x$, $y$에 $\mathbb{R}^3$의 원소 $x \times y$를 성분의 식으로 정합니다. 외적의 성질 여럿이 한 등식 $\langle x \times y, z \rangle = \det [x \; y \; z]$에서 나옵니다. 행렬식이 같은 두 열에서 $0$이 되므로 $x \times y$는 $x$와 $y$에 직교하고, 행렬식이 곱을 곱으로 보내므로 직교행렬 $Q$로 옮긴 외적은 $Q(x \times y) = (\det Q)(Qx \times Qy)$를 만족합니다. 라그랑주 항등식 $\lVert x \times y \rVert^2 = \lVert x \rVert^2 \lVert y \rVert^2 - \langle x, y \rangle^2$은 성분으로 계산하고, 코시–슈바르츠 부등식의 등호 조건과 합쳐 $x \times y = 0$인 것이 $x$, $y$가 일차종속일 때임을 얻습니다. 같은 구간 위의 두 곡선의 외적은 곱의 법칙대로 미분되고, 성분의 곱을 거쳐 $k$번 미분가능성과 $k$계 도함수의 연속을 지킵니다. 기호 $\times$는 $\mathbb{R}^3$의 두 원소와 그런 두 곡선 사이에만 쓰고, 집합의 곱집합과 다른 기호입니다.

[[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]는 정규직교 기저 $u, v, w$를 열로 둔 행렬의 행렬식이 $1$일 때 그 기저를 양의 방향이라 부릅니다. 그 행렬은 직교행렬이므로 행렬식은 $1$이거나 $-1$이고, 그래서 양의 방향은 행렬식이 양수인 것과 같습니다. 정규직교 열 $u, v$에 $u \times v$를 붙이면 양의 방향 정규직교 기저가 되고, 거꾸로 양의 방향이면 $w = u \times v$, $u = v \times w$, $v = w \times u$입니다. 양의 방향 정규직교 기저에서 앞의 두 벡터의 순서를 맞바꾸면 양의 방향이 아니게 되므로, 이 이름은 순서 있는 열에 붙습니다. 행렬식이 $1$인 직교행렬은 양의 방향 정규직교 기저를 양의 방향 정규직교 기저로 보내고, 두 양의 방향 정규직교 기저 사이에는 한쪽을 다른 쪽으로 보내는 행렬이 하나뿐이며 그것은 행렬식이 $1$인 직교행렬입니다.

[[frenet-frame|프레네 틀]]은 곡률이 늘 양수인 $\mathbb{R}^3$의 $3$번 연속미분가능한 정칙 곡선 $\gamma$에서 단위 접벡터의 도함수 $\mathbf{t}_\gamma'$을 정규화해 주법벡터 $\mathbf{n}_\gamma$를 정하고, 외적 $\mathbf{b}_\gamma = \mathbf{t}_\gamma \times \mathbf{n}_\gamma$를 종법벡터라 부릅니다. 단위벡터의 도함수는 자기 자신에 수직이므로 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$는 정규직교이고, 앞의 항목에 의해 세 벡터는 양의 방향 정규직교 기저가 됩니다. 이 세 벡터를 열로 둔 행렬 $F_\gamma$가 프레네 틀입니다. 곡률이 $0$인 점에서는 $\mathbf{t}_\gamma' = 0$이어서 정규화할 수 없으므로, 프레네 틀은 곡률이 늘 양수인 곡선에만 둡니다. 같은 항목에서 방향을 뒤집는 다시 매기기가 $\mathbf{t}_\gamma$와 $\mathbf{b}_\gamma$의 부호만 바꾸고, 강체 운동 $f(x) = Qx + c$가 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$에는 $Q$를, $\mathbf{b}_\gamma$에는 $(\det Q)Q$를 곱한다는 것을 증명합니다. 주법벡터라는 이름은 평면 곡선의 단위 법벡터와 구별하려고 붙인 것입니다.

[[torsion-of-a-curve|열률]] $\tau_\gamma$는 $\langle \mathbf{n}_\gamma', \mathbf{b}_\gamma \rangle$를 속력으로 나눈 것이고, 곡선이 $\mathbf{t}_\gamma$와 $\mathbf{n}_\gamma$가 펼치는 평면을 벗어나며 비틀리는 빠르기를 잽니다. 계산에는 외적 공식 $\kappa_\gamma = \lVert \gamma' \times \gamma'' \rVert / \lVert \gamma' \rVert^3$과 $\tau_\gamma = \det[\gamma' \; \gamma'' \; \gamma'''] / \lVert \gamma' \times \gamma'' \rVert^2$을 씁니다. 앞의 것은 라그랑주 항등식과 2단원의 곡률의 공식을 맞댄 것입니다. 열률은 가역 다시 매기기에서 방향과 상관없이 그대로이고, 강체 운동에서는 $\det Q$가 곱해집니다. 그래서 거울에 비친 나선은 열률의 부호가 바뀝니다.

[[frenet-serret-formulas|프레네–세레 공식]]은 세 벡터의 도함수를 다시 그 기저로 나타낸 것입니다. 속력을 $v$라 하면 $\mathbf{t}_\gamma' = v\kappa_\gamma\mathbf{n}_\gamma$, $\mathbf{n}_\gamma' = -v\kappa_\gamma\mathbf{t}_\gamma + v\tau_\gamma\mathbf{b}_\gamma$, $\mathbf{b}_\gamma' = -v\tau_\gamma\mathbf{n}_\gamma$이고, 행렬로는 $F_\gamma' = F_\gamma K_\gamma$입니다. $K_\gamma$는 연속이고 그 값은 전치하면 $-1$배가 되는 행렬입니다. 4단원은 이런 계수의 선형 연립 방정식의 해가 한 시각의 값으로 정해진다는 것을 보이고, 그것으로 곡률과 열률이 곡선을 정한다는 공간 곡선의 기본정리를 증명합니다.

[[torsion-zero-iff-planar|열률이 늘 0 인 것과 한 평면 위에 놓이는 것]]은 프레네–세레 공식의 첫 응용입니다. 열률이 늘 $0$이면 $\mathbf{b}_\gamma' = 0$이어서 종법벡터가 상수이고, 곡선은 그 벡터에 수직인 평면 $\{x : \langle x, w \rangle = c\}$에 놓입니다. 거꾸로 이런 평면에 놓이면 $w$는 늘 $\pm\mathbf{b}_\gamma$이고 열률은 $0$입니다. 곡률이 한 점에서 $0$이면 그 점의 양쪽 조각이 서로 다른 평면에 놓일 수 있다는 반례도 둡니다.

[[examples-of-frenet-frame|프레네 틀의 예]]는 나선 $\mathfrak{h}_{a,b}$의 프레네 틀을 계산해 곡률 $a/(a^2 + b^2)$과 열률 $b/(a^2 + b^2)$이 상수임을 보이고, 거꾸로 양수 $\kappa_0$와 실수 $\tau_0$마다 곡률이 $\kappa_0$, 열률이 $\tau_0$인 나선이 정확히 하나 있음을 보입니다. 4단원은 이것을 써서 곡률과 열률이 상수인 곡선을 다룹니다. 모멘트 곡선 $(t, t^2, t^3)$의 곡률과 열률, 그리고 곡률이 한 점에서 $0$인 곡선 $(t, t^3, 0)$에서 프레네 틀이 그 점을 지나 이어지지 않는다는 것도 계산합니다.
