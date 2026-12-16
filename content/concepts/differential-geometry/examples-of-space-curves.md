---
title: 공간 곡선의 예
title_en: Examples of Space Curves
aliases: [공간 곡선의 기본정리의 예, 거울에 비친 나선과 고유 강체 운동, 모멘트 곡선의 대칭, examples for the fundamental theorem of space curves]
kind: proposition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "공간 곡선의 기본정리의 가정이 하나씩 왜 필요한지 보는 예이다. 거울에 비친 나선은 곡률과 속력이 같지만 열률의 부호가 달라 고유 강체 운동과 다시 매기기로 겹칠 수 없고, 평면 위의 원은 거울로도 자기 자신이 된다. 곡률이 1 + |s| 인 곡선은 없고, 속력이 다르면 곡률과 열률이 같아도 겹치지 않는다. 모멘트 곡선을 거꾸로 지난 곡선은 기본정리가 주는 회전으로 원래 곡선과 겹친다."
requires: [interval, real-valued-function, absolute-value, triangle-inequality, continuous-function, derivative, derivative-rules, real-function-space, standard-inner-product, norm-in-inner-product-space, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, curvature-of-a-curve, rigid-motion-of-rn, orthogonal-matrix, determinant, examples-of-regular-curves, cross-product, frenet-frame, torsion-of-a-curve, examples-of-frenet-frame, fundamental-theorem-of-space-curves, constant-curvature-and-torsion]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, F Fundamental theorem of space curves, Theorem 5.14, p.51, torsion-new.tex:296–301; B Torsion, Exercise 5.1, p.48, torsion-new.tex:76–81; Exercise 5.6, p.50, torsion-new.tex:183–185; 2 Length, D Arc-length parametrization, Exercise 2.12, p.20, length-new.tex:260–264; 3 Curvature, E Total curvature, Exercise 3.9, p.31, curve-curvature-new.tex:159–163"
    checked: original
    note: "출처 Theorem 5.14(p.51)는 smooth 한 κ, τ 에서 곡선이 orientation-preserving isometry 를 빼고 하나로 정해진다고 진술한다. 이 항목의 (1)과 (2)는 그 'orientation-preserving' 이 무엇을 가리는지, (3)과 (4)는 이 사이트의 기본정리가 둔 가정(곡률의 연속미분가능, 같은 속력)이 무엇을 가리는지를 예로 보인다. 출처 Exercise 5.1(p.48)은 나선 (a cos t, a sin t, bt) 의 곡률과 열률을 구하는 연습문제로 (1), (2), (4)와 같은 곡선을 다루고, 그 해답 쪽(p.190)은 b < 0 인 경우를 포함한 (a, b) 를 다룬다. 출처 Exercise 5.6(p.50)은 곡선 (t, t², t³) 의 곡률 κ(t) 와 열률 τ(t) 를 구하라는 연습문제이고 출처는 이 곡선을 moment curve 라 부른다. (5)와 반례 '거울에 비친 모멘트 곡선'이 같은 곡선을 다룬다. 확인 질문 '(4)의 $\\eta$와 $\\mathfrak{h}_{a,b}$를 각각 호의 길이로 다시 매기면 어떻게 되는가?'는 출처 Exercise 2.12(p.20)가 나선 (a cos t, a sin t, bt) 를 호의 길이로 다시 매기라는 것과 같은 계산을 쓴다. (1), (2), (4)가 쓰는 나선의 곡률 a/c² 는 출처 Exercise 3.9(p.31)가 나선 (a·cos t, a·sin t, b·t) 의 곡률을 구하게 하는 것과 같은 계산이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 존재와 유일성 증명을 통독했다"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 절댓값은 [[absolute-value]], 미분가능은 [[derivative]]의 것이다. $3$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]], 가역 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 프레네 틀 $F_\gamma$는 [[frenet-frame|프레네 틀]], 열률 $\tau_\gamma$는 [[torsion-of-a-curve|열률]], 강체 운동과 고유 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 나선 $\mathfrak{h}_{a,b}$는 [[examples-of-regular-curves|원, 나선, 사이클로이드와 삼차 포물선]]의 것이다. $D$는 대각성분이 차례로 $1, 1, -1$인 $3 \times 3$ 대각행렬이고, $a$는 양수, $c = \sqrt{a^2 + b^2}$이다.

1. (거울에 비친 나선) $b \ne 0$이라 하자. 모든 실수 $t$에서 $D\,\mathfrak{h}_{a,b}(t) = \mathfrak{h}_{a,-b}(t)$이고, $x$에서의 값이 $Dx$인 함수는 고유 강체 운동이 아닌 강체 운동이다. 두 나선은 모든 $t$에서 속력이 $c$, 곡률이 $a/c^2$로 같고, 열률은 각각 늘 $b/c^2$와 $-b/c^2$이다. 고유 강체 운동 $f$와 $3$번 연속미분가능한 가역 다시 매기기 $h : \mathbb{R} \to \mathbb{R}$로서 $\mathfrak{h}_{a,-b} = f \circ \mathfrak{h}_{a,b} \circ h$인 것은 없다.
2. (평면 위의 원) $b = 0$이면 모든 실수 $t$에서 $D\,\mathfrak{h}_{a,0}(t) = \mathfrak{h}_{a,0}(t)$이다. 따라서 강체 운동 $g$로서 $\mathfrak{h}_{a,0} = g \circ \mathfrak{h}_{a,0}$인 것에는 항등함수와 $x$에서의 값이 $Dx$인 함수가 있고, 그 가운데 고유 강체 운동은 항등함수뿐이다.
3. (곡률이 연속미분가능하지 않은 함수) $s$에서의 값이 $1 + |s|$인 함수 $\kappa : \mathbb{R} \to \mathbb{R}$는 연속이고 값이 늘 양수이지만, $3$번 연속미분가능한 정칙 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$으로서 모든 $s$에서 $\kappa_\gamma(s) = \kappa(s)$인 것은 없다.
4. (속력이 다른 곡선) $b$가 실수이고 $\eta(t) = \mathfrak{h}_{a,b}(2t)$로 정한 곡선 $\eta : \mathbb{R} \to \mathbb{R}^3$을 생각하자. 모든 $t$에서 $\kappa_\eta(t) = \kappa_{\mathfrak{h}_{a,b}}(t) = a/c^2$이고 $\tau_\eta(t) = \tau_{\mathfrak{h}_{a,b}}(t) = b/c^2$이지만, $\eta$의 속력은 늘 $2c$이고 $\mathfrak{h}_{a,b}$의 속력은 늘 $c$이다. 강체 운동 $g$로서 $\eta = g \circ \mathfrak{h}_{a,b}$인 것은 없다.
5. (모멘트 곡선을 거꾸로 지나기) $t$에서의 값이 $(t, t^2, t^3)$인 곡선 $\mu : \mathbb{R} \to \mathbb{R}^3$과, $t$에서의 값이 $\mu(-t)$인 곡선 $\tilde{\mu} : \mathbb{R} \to \mathbb{R}^3$을 생각하자. 두 곡선은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 곡률이 늘 양수이며, 모든 $t$에서 속력, 곡률, 열률이 같다. $F_\mu(0) = I_3$이고 $F_{\tilde{\mu}}(0) = P$이며, 여기서 $P$는 대각성분이 차례로 $-1, 1, -1$인 대각행렬이다. 고유 강체 운동 $f$로서 $\tilde{\mu} = f \circ \mu$인 것은 $x$에서의 값이 $Px$인 함수 하나뿐이고, 모든 $t$에서 $\mu(-t) = P\mu(t)$이다.
:::

:::english
Let $D = \operatorname{diag}(1, 1, -1)$, $a > 0$ and $c = \sqrt{a^2 + b^2}$.

1. (Mirrored helix) If $b \ne 0$, then $D\mathfrak{h}_{a,b} = \mathfrak{h}_{a,-b}$, and the function sending $x$ to $Dx$ is an improper rigid motion. The two helices have the same speed $c$ and curvature $a/c^2$, but torsion $b/c^2$ and $-b/c^2$. There is no proper rigid motion $f$ and 3 times continuously differentiable invertible reparametrization $h : \mathbb{R} \to \mathbb{R}$ with $\mathfrak{h}_{a,-b} = f \circ \mathfrak{h}_{a,b} \circ h$.
2. (Planar circle) If $b = 0$, then $D\mathfrak{h}_{a,0} = \mathfrak{h}_{a,0}$; among the rigid motions $g$ with $\mathfrak{h}_{a,0} = g \circ \mathfrak{h}_{a,0}$ are the identity and the function sending $x$ to $Dx$, and the identity is the only proper one.
3. (Curvature that is not continuously differentiable) The function $\kappa(s) = 1 + |s|$ on $\mathbb{R}$ is continuous and positive, but no 3 times continuously differentiable regular curve $\gamma : \mathbb{R} \to \mathbb{R}^3$ has $\kappa_\gamma = \kappa$.
4. (Different speeds) For $\eta(t) = \mathfrak{h}_{a,b}(2t)$, the curvature and torsion of $\eta$ and $\mathfrak{h}_{a,b}$ agree at every $t$, but their speeds are $2c$ and $c$; no rigid motion $g$ has $\eta = g \circ \mathfrak{h}_{a,b}$.
5. (Moment curve run backwards) For $\mu(t) = (t, t^2, t^3)$ and $\tilde{\mu}(t) = \mu(-t)$, the two curves have the same speed, curvature and torsion at every $t$, $F_\mu(0) = I_3$ and $F_{\tilde{\mu}}(0) = P = \operatorname{diag}(-1, 1, -1)$. The only proper rigid motion $f$ with $\tilde{\mu} = f \circ \mu$ is the function sending $x$ to $Px$, and $\mu(-t) = P\mu(t)$.
:::

## 직관

[[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 결론은 "곡률, 열률, 속력이 같으면 돌리고 밀어서 겹친다"입니다. 이 항목의 다섯 예는 그 문장의 낱말을 하나씩 건드립니다. (1)은 "돌리고 밀어서"를 "비추어서"로 바꾸면 열률이 뒤집힌다는 것, 그래서 오른나사와 왼나사는 돌리고 미는 것으로는 겹치지 않는다는 것입니다. 시간을 거꾸로 돌려 지나도 열률은 그대로이므로 다시 매기기를 허락해도 소용없습니다. (2)는 열률이 $0$인 곡선에서는 거울과 항등함수를 구별할 수 없어서, 강체 운동 전체에서는 "하나뿐"이 깨진다는 것입니다. (3)은 곡률에 연속미분가능을 요구하는 것이 사치가 아니라는 것, (4)는 같은 길을 다른 빠르기로 지나는 두 곡선은 그 자체로는 겹치지 않는다는 것입니다.

(5)는 기본정리가 실제로 강체 운동을 찾아 주는 예입니다. 모멘트 곡선은 $t$와 $-t$에서 곡률과 열률이 같으므로, 거꾸로 지난 곡선과 원래 곡선은 고유 강체 운동 하나로 겹칩니다. $t = 0$에서 두 프레네 틀을 비교하면 그 운동이 $e_2$ 축 둘레로 반 바퀴 돌리기라는 것이 바로 읽힙니다.

## 증명

:::proof
"틀 (n)"은 [[frenet-frame|프레네 틀]]의 번호, "열률 (n)"은 [[torsion-of-a-curve|열률]]의 번호, "강체 (n)"은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 번호, "나선 (n)"은 [[examples-of-frenet-frame|프레네 틀의 예]]의 번호, "기본정리 (n)"은 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 번호이다. $D$는 대각행렬이고 $D^TD = I_3$이므로 직교행렬이고, [[determinant|행렬식]]의 (4)의 $3 \times 3$ 공식에서 $0$이 아닌 항은 대각성분의 곱 하나뿐이므로 $\det D = 1 \cdot 1 \cdot (-1) = -1$이다. 따라서 $x$에서의 값이 $Dx$인 함수는 강체 운동이고([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (5)의 (i)) 고유 강체 운동이 아니다.

**(1).** $D(a\cos t, a\sin t, bt) = (a\cos t, a\sin t, -bt) = \mathfrak{h}_{a,-b}(t)$이다. 나선 (1)에 의해 $\mathfrak{h}_{a,b}$와 $\mathfrak{h}_{a,-b}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, 속력은 둘 다 $\sqrt{a^2 + b^2} = \sqrt{a^2 + (-b)^2} = c$, 곡률은 둘 다 $a/c^2 > 0$, 열률은 각각 $b/c^2$, $-b/c^2$이다. 고유 강체 운동 $f$와 $3$번 연속미분가능한 가역 다시 매기기 $h : \mathbb{R} \to \mathbb{R}$로서 $\mathfrak{h}_{a,-b} = f \circ \mathfrak{h}_{a,b} \circ h$라 하자. 틀 (5)에 의해 $\mathfrak{h}_{a,b} \circ h$는 곡률이 늘 양수인 $3$번 연속미분가능한 정칙 곡선이고, 열률 (5)에 의해 모든 $s$에서 $\tau_{\mathfrak{h}_{a,b} \circ h}(s) = \tau_{\mathfrak{h}_{a,b}}(h(s)) = b/c^2$이다. 열률 (6)에 의해 $f$로 옮겨도 열률은 그대로이므로 $\tau_{\mathfrak{h}_{a,-b}}(s) = b/c^2$이다. 그런데 이 값은 $-b/c^2$이므로 $2b/c^2 = 0$, 곧 $b = 0$이 되어 가정과 어긋난다.

**(2).** $b = 0$이면 $\mathfrak{h}_{a,0}(t)$의 셋째 성분이 $0$이므로 $D\mathfrak{h}_{a,0}(t) = \mathfrak{h}_{a,0}(t)$이다. 항등함수는 고유 강체 운동이고(강체 (4)의 (iii)) $\mathfrak{h}_{a,0} = \mathrm{id} \circ \mathfrak{h}_{a,0}$이다. 나선 (1)에 의해 $\mathfrak{h}_{a,0}$은 곡률이 늘 양수인 $3$번 연속미분가능한 정칙 곡선이므로, 기본정리 (2)의 (ii)를 $\gamma_1 = \gamma_2 = \mathfrak{h}_{a,0}$에 쓰면 그런 고유 강체 운동은 하나뿐, 곧 항등함수뿐이다.

**(3).** 실수 $s$, $x$에서 [[triangle-inequality|삼각부등식]]의 (2)에 의해 $|\kappa(x) - \kappa(s)| = \bigl|\,|x| - |s|\,\bigr| \le |x - s|$이므로, 양수 $\varepsilon$마다 $\delta = \varepsilon$으로 잡으면 [[continuous-function|연속함수]]의 정의가 성립하고 $\kappa$는 연속이다. $0 \le |s|$이므로 $1 \le \kappa(s)$이다. $3$번 연속미분가능한 정칙 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$이 모든 $s$에서 $\kappa_\gamma(s) = \kappa(s)$를 만족한다고 하자. 곡률이 늘 양수이므로 [[curvature-of-a-curve|곡선의 곡률]]의 (5)의 (iii)에 의해 $\kappa_\gamma$는 $1$번 연속미분가능하고, 특히 $0$에서 미분가능하다. 상수함수 $1$도 $0$에서 미분가능하므로 [[derivative-rules|미분의 연산]]의 (3)에 의해 $\kappa_\gamma - 1$, 곧 $s$에서의 값이 $|s|$인 함수는 $0$에서 미분가능하다. 이것은 [[derivative|미분]]의 (3)($r = 1$)과 어긋난다.

**(4).** $h(t) = 2t$는 방향을 지키는, 모든 $k$에서 $k$번 연속미분가능한 가역 다시 매기기이다([[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (6)). 같은 항목의 (2)의 (i)에 의해 $\eta$는 정칙 곡선이고 속력은 $|h'(t)|\,\lVert \mathfrak{h}_{a,b}'(2t) \rVert = 2c$이다. 틀 (5)와 열률 (5)에 의해 $\kappa_\eta(t) = \kappa_{\mathfrak{h}_{a,b}}(2t) = a/c^2$, $\tau_\eta(t) = \tau_{\mathfrak{h}_{a,b}}(2t) = b/c^2$이다. 강체 운동 $g$로서 $\eta = g \circ \mathfrak{h}_{a,b}$라면 강체 (6)의 (ii)에 의해 $\eta$의 속력은 $\mathfrak{h}_{a,b}$의 속력 $c$와 같아야 하는데, $2c \ne c$이다($c > 0$).

**(5).** 나선 (3)에 의해 $\mu$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 곡률이 늘 양수이며, 모든 $t$에서 $\mu'(t) = (1, 2t, 3t^2)$, $\mu'(t) \times \mu''(t) = (6t^2, -6t, 2)$이고 $\kappa_\mu(t)$, $\tau_\mu(t)$는 거기 적힌 식이다. 그 두 식과 속력 $\lVert \mu'(t) \rVert = \sqrt{1 + 4t^2 + 9t^4}$는 $t$를 $-t$로 바꿔도 값이 같다($t$의 짝수 거듭제곱만 들어 있다). $h(t) = -t$는 방향을 뒤집는, 모든 $k$에서 $k$번 연속미분가능한 가역 다시 매기기이므로([[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (6)) $\tilde{\mu} = \mu \circ h$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 속력은 $|{-1}|\,\lVert \mu'(-t) \rVert = \lVert \mu'(t) \rVert$이다(같은 항목의 (2)의 (i)). 틀 (5)와 열률 (5)에 의해 $\kappa_{\tilde{\mu}}(t) = \kappa_\mu(-t) = \kappa_\mu(t)$, $\tau_{\tilde{\mu}}(t) = \tau_\mu(-t) = \tau_\mu(t)$이다.

$t = 0$에서 $\mu'(0) = (1, 0, 0)$이고 $\mu'(0) \times \mu''(0) = (0, 0, 2)$이므로, 열률 (3)과 [[regular-curve|정칙 곡선과 단위 접벡터]]의 정의에 의해 $\mathbf{t}_\mu(0) = e_1$, $\mathbf{b}_\mu(0) = (0, 0, 2)/2 = e_3$이고, 틀 (1)의 $\mathbf{b} \times \mathbf{t} = \mathbf{n}$에 의해 $\mathbf{n}_\mu(0) = e_3 \times e_1 = e_2$이다([[cross-product|외적]]의 (8)). 따라서 $F_\mu(0) = I_3$이다. 틀 (5)($\varepsilon = -1$)에 의해 $\mathbf{t}_{\tilde{\mu}}(0) = -e_1$, $\mathbf{n}_{\tilde{\mu}}(0) = e_2$, $\mathbf{b}_{\tilde{\mu}}(0) = -e_3$이므로 $F_{\tilde{\mu}}(0) = P$이다.

기본정리 (2)의 (ii)를 $\gamma_1 = \mu$, $\gamma_2 = \tilde{\mu}$, $s_0 = 0$에 쓰면 고유 강체 운동 $f$로서 $\tilde{\mu} = f \circ \mu$인 것이 정확히 하나 있고, $Q = F_{\tilde{\mu}}(0)F_\mu(0)^T = P I_3 = P$, $f(x) = Px + \tilde{\mu}(0) - P\mu(0) = Px$이다($\mu(0) = \tilde{\mu}(0) = 0_{\mathbb{R}^3}$). 따라서 모든 $t$에서 $\mu(-t) = \tilde{\mu}(t) = P\mu(t)$이다. 실제로 $P(t, t^2, t^3) = (-t, t^2, -t^3) = \mu(-t)$로 직접 확인된다. $\blacksquare$
:::

## 예시와 반례

:::example[곡률이 1 + s² 이면 그런 곡선이 있다]
(3)과 달리 $s$에서의 값이 $1 + s^2$인 함수는 모든 $k$에서 $k$번 연속미분가능하고 값이 늘 양수입니다. 그래서 [[fundamental-theorem-of-space-curves|공간 곡선의 기본정리]]의 (1)에 의해, 아무 연속함수 $\tau$와 아무 출발점·처음 틀에 대해서도 곡률이 $1 + s^2$이고 열률이 $\tau$인 $3$번 연속미분가능한 단위 속력 곡선 $\mathbb{R} \to \mathbb{R}^3$이 있습니다. (3)이 막는 것은 곡률이 $0$에서 꺾이는 것이지, 곡률이 커지는 것이 아닙니다.
:::

:::counterexample[거울에 비친 모멘트 곡선]
(5)의 $\mu$를 $D$로 비춘 곡선 $D\mu(t) = (t, t^2, -t^3)$은 곡률이 $\mu$와 같고 열률은 [[torsion-of-a-curve|열률]]의 (6)에 의해 $-\tau_\mu(t) = -3/(9t^4 + 9t^2 + 1)$로 늘 음수입니다. $\mu$와 $\tilde{\mu}$의 열률은 늘 양수이므로, $D\mu$는 $\mu$나 $\tilde{\mu}$를 고유 강체 운동으로 옮긴 것도, 그것을 다시 매긴 것도 아닙니다(다시 매기기와 고유 강체 운동은 열률의 값을 바꾸지 않습니다). (5)의 대칭이 거울이 아니라 회전이라는 것이 열률의 부호에서도 보입니다.
:::

## 확인 질문

:::check[(4)의 $\eta$와 $\mathfrak{h}_{a,b}$를 각각 호의 길이로 다시 매기면 어떻게 되는가?]
둘 다 곡률이 늘 $a/c^2$, 열률이 늘 $b/c^2$인 $3$번 연속미분가능한 정칙 곡선이므로, [[constant-curvature-and-torsion|곡률과 열률이 상수인 곡선]]의 (4)에 의해 둘 다 같은 단위 속력 나선 $\beta$를 고유 강체 운동으로 옮긴 꼴로 쓰입니다. 속력의 차이는 다시 매기기에 흡수되고, (4)에서 겹치지 않던 것은 빠르기만 달랐기 때문입니다.
:::

:::check[(1)에서 다시 매기기로 방향을 뒤집으면 왜 열률의 부호를 바꿀 수 없는가?]
[[torsion-of-a-curve|열률]]의 (5)에 의해 열률은 가역 다시 매기기에서 방향을 지키든 뒤집든 그대로입니다. 방향을 뒤집으면 종법벡터의 부호가 바뀌지만 주법벡터의 도함수의 부호도 함께 바뀌기 때문입니다. 그래서 오른나사를 거꾸로 지나도 오른나사입니다.
:::
