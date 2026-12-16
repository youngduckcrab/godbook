---
title: 강볼록 곡선의 네 꼭짓점 정리
title_en: Four Vertex Theorem for Strictly Convex Curves
aliases: [네 꼭짓점 정리, 사정점 정리, 무코파디아야의 정리, four vertex theorem, four-vertex theorem, Mukhopadhyaya theorem]
kind: theorem
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "3번 연속미분가능한 강볼록 주기 곡선의 부호 곡률이 상수가 아니면, 한 주기 안의 네 시각 t₁ < t₂ < t₃ < t₄ 에서 부호 곡률의 도함수의 부호가 차례로 +, −, +, − 이다. 따라서 한 주기 안에 꼭짓점이 넷 이상 있다. 증명은 부호 곡률의 도함수와 높이 함수의 곱의 적분이 늘 0 이라는 항등식에, 부호 곡률이 가장 작은 점과 가장 큰 점을 잇는 직선을 쓴다."
requires: [real-number-arithmetic, order-properties-of-reals, prime-number, interval, standard-inner-product, norm-in-inner-product-space, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, periodic-function, extreme-value-theorem, intermediate-value-theorem, mean-value-theorem, derivative, chain-rule, derivative-and-monotonicity, continuous-implies-integrable, oriented-integral, linearity-of-the-integral, integration-by-parts, fundamental-theorem-of-calculus-first-form, maximum-principle-for-harmonic-functions, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, periodic-curve, plane-and-complex-plane, signed-curvature, angle-function-of-plane-curve, rotation-index, examples-of-rotation-index, strictly-convex-periodic-curve, vertex-of-a-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "7 Supporting curves, F Four-vertex theorem, Theorem 7.17, p.71, supporting-curves.tex:419–421, 425–433; Theorem 7.18, p.71, supporting-curves.tex:444–447; Advanced exercise 7.21, p.72, supporting-curves.tex:510–516; 풀이 p.193, sol-new.tex:1088–1089"
    checked: original
    note: "출처 Theorem 7.17 은 매끄러운 단순 닫힌 평면 곡선에는 꼭짓점이 적어도 넷 있다고 진술한다. 이 항목은 이것을 강볼록 주기 곡선으로 좁힌 (3)을 증명한다. 출처는 무코파디아야가 이 정리를 볼록 곡선에 대해 처음 증명했다고 적는다(p.71). 출처의 증명은 7E 절 Moon in a puddle 의 Key lemma 7.15 로 접촉원이 곡선을 네 점에서 받친다는 Theorem 7.18 을 얻고, 나선 보조정리(Lemma 6.11)로 그 네 점이 꼭짓점임을 보인다. Key lemma 의 증명은 곡선이 둘러싼 닫힌 영역을 쓰므로 이 항목은 그 길을 따르지 않고, 적분 항등식 (1)과 부호 곡률의 최솟점과 최댓점을 잇는 직선으로 증명한다. 출처 Advanced exercise 7.21 은 단순 닫힌 곡선이 원과 2n 개의 점에서 같은 순환 순서로 만나면 꼭짓점이 2n 개 이상임을 보이게 하고, 풀이(p.193)는 Key lemma 의 증명을 순환 구간마다 되풀이하라고 적는다. 이 항목의 증명도 곡선이 한 직선과 한 주기에 정확히 두 시각에서 만난다는 것을 쓴다. 반례 '회전 지수가 2 이면 꼭짓점이 둘뿐일 수 있다'의 리마송은 출처 p.71 의 그림 설명이 말하는 첫째 곡선(자기 자신과 한 번 만나고 꼭짓점이 정확히 둘)과 같은 모양이다. 예시 '타원에서는 꼭짓점이 정확히 넷이다'는 같은 그림 설명의 둘째 곡선(자기 자신과 만나지 않고 꼭짓점이 정확히 넷)과 같은 결론이다."
  - ref: deturck-four-vertex-theorem
    loc: "Abstract, p.1; I. Why is the Four Vertex Theorem true?, 1. A simple construction, p.2–3; 20. Extensions and generalizations of the Four Vertex Theorem, (2), p.33; 21. History, p.36"
    checked: original
    note: "초록(p.1)은 무코파디아야가 1909년에 strictly convex 곡선에 대해, 크네저가 1912년에 모든 단순 닫힌 평면 곡선에 대해 네 꼭짓점 정리를 증명했다고 적고, 21절(p.36)은 무코파디아야의 증명이 곡률이 늘 양수인 경우라고 적는다. 1절(p.2–3)은 반례가 있다면 곡률이 상수가 아니고 최솟점과 최댓점이 하나씩이며 그 사이의 두 호에서 단조인 단순 닫힌 곡선일 것이라고 적고, 원호를 이어 그런 곡선을 만들려다 닫히지 않는 것을 보인다. 이 항목의 증명의 둘째 단계(최솟점에서 최댓점까지 단조증가, 그 뒤 단조감소)가 같은 모양을 귀류의 가정에서 얻는다. 같은 절(p.3)은 자기 교차를 허락하면 극좌표 r = −1 − 2 sin θ 의 곡선처럼 곡률의 최솟값과 최댓값이 하나씩이고 그 사이에서 단조인 곡선이 있다고 적는다. 반례 '회전 지수가 2 이면 꼭짓점이 둘뿐일 수 있다'의 리마송이 그 곡선을 회전한 것과 같다. 20절의 (2)(p.33)는 핑칼(Pinkall)이 어떤 회전 지수에 대해서도 꼭짓점이 둘뿐인 닫힌 곡선이 있다고 지적했다고 적는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 네 꼭짓점 정리 증명을 통독했다"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]]을 준다. $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이고, 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 강볼록 $L$-주기 곡선은 [[strictly-convex-periodic-curve|강볼록 주기 곡선]], 꼭짓점과 $k_\gamma'$은 [[vertex-of-a-curve|곡선의 꼭짓점]]의 것이다. 방향 있는 적분 $\int_\alpha^\beta$는 [[oriented-integral]]의 것이다. 아래에서 $L$은 양의 실수이다.

1. (적분 항등식) $\gamma : \mathbb{R} \to \mathbb{R}^2$가 $3$번 연속미분가능한 $L$-주기 정칙 곡선이고 $w \in \mathbb{R}^2$, $c \in \mathbb{R}$이면 모든 실수 $a$에서
   $$
   \int_a^{a + L} k_\gamma' \cdot \bigl(\langle \gamma, w \rangle - c\bigr) = 0
   $$
   이다. 여기서 피적분함수는 $t$에서의 값이 $k_\gamma'(t)\bigl(\langle \gamma(t), w \rangle - c\bigr)$인 연속함수이다.
2. (**네 꼭짓점 정리**, 부호의 꼴) $\gamma$가 $3$번 연속미분가능한 강볼록 $L$-주기 곡선이고 $k_\gamma$가 상수함수가 아니면, 실수 $t_1 < t_2 < t_3 < t_4 < t_1 + L$이 있어
   $$
   \begin{aligned}
   &0 < k_\gamma'(t_1),\quad k_\gamma'(t_2) < 0, \\
   &0 < k_\gamma'(t_3),\quad k_\gamma'(t_4) < 0
   \end{aligned}
   $$
   이다.
3. (**네 꼭짓점 정리**) $\gamma$가 $3$번 연속미분가능한 강볼록 $L$-주기 곡선이면, 모든 실수 $a$에서 $[a, a + L)$에는 $\gamma$의 서로 다른 꼭짓점이 넷 이상 있다.
:::

:::english
$L$ is a positive real number.

1. (An integral identity) If $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a three times continuously differentiable $L$-periodic regular curve, $w \in \mathbb{R}^2$ and $c \in \mathbb{R}$, then $\int_a^{a+L} k_\gamma' \cdot (\langle \gamma, w \rangle - c) = 0$ for every real $a$.
2. (**Four vertex theorem**, sign form) If $\gamma$ is a three times continuously differentiable strictly convex $L$-periodic curve whose signed curvature is not constant, then there are real numbers $t_1 < t_2 < t_3 < t_4 < t_1 + L$ with $k_\gamma'(t_1) > 0$, $k_\gamma'(t_2) < 0$, $k_\gamma'(t_3) > 0$ and $k_\gamma'(t_4) < 0$.
3. (**Four vertex theorem**) If $\gamma$ is a three times continuously differentiable strictly convex $L$-periodic curve, then for every real $a$ the interval $[a, a + L)$ contains at least four distinct vertices of $\gamma$.
:::

## 직관

[[vertex-of-a-curve|곡선의 꼭짓점]]의 (3)에 의해 한 주기에는 부호 곡률이 가장 작은 시각과 가장 큰 시각이 있어 꼭짓점이 둘 이상 있다. 네 꼭짓점 정리는 강볼록 곡선이면 그것으로 끝나지 않는다는 것이다. 부호 곡률이 한 주기 동안 가장 작은 곳에서 가장 큰 곳까지 한 번 오르고 다시 한 번 내려오기만 하는 강볼록 곡선은 없다.

그런 곡선이 있다고 하자. 부호 곡률이 가장 작은 점 $P$와 가장 큰 점 $Q$를 잇는 직선을 그으면, 곡선은 그 직선과 한 주기에 $P$, $Q$ 두 번만 만나고 두 호는 직선의 서로 다른 쪽에 있다. 그러면 한쪽 호에서는 부호 곡률이 오르고 다른 쪽 호에서는 내리므로, "부호 곡률의 변화율 × 직선으로부터의 부호 있는 거리"가 한 주기 내내 한 부호이고 $0$이 아닌 곳이 있다. 그런데 이 곱의 한 주기 적분은 어떤 곡선에서나 $0$이다((1)). 이것이 모순이다.

(1)은 부분적분으로 부호 곡률의 변화율을 부호 곡률 자체로 옮긴 뒤, 부호 곡률 × 속력이 각 함수의 도함수라는 것을 쓰면 적분이 사인함수의 한 주기 증가량이 되어 $0$이다. 이 항등식에는 강볼록이라는 가정이 필요 없다.

회전 지수 $1$은 "곡선이 직선과 한 주기에 두 번만 만나고 두 호가 직선의 서로 다른 쪽에 있다"에서 쓰인다([[strictly-convex-periodic-curve|강볼록 주기 곡선]]의 (2)). 리마송처럼 부호 곡률이 늘 양수여도 회전 지수가 $2$이면 직선과 한 주기에 네 번 만날 수 있고, 실제로 리마송의 꼭짓점은 한 주기에 둘뿐이다(반례). 부호 곡률이 양수라는 것은 직선의 두 쪽을 높이 함수의 부호로 가르는 데 쓰인다.

## 증명

:::idea
(1)은 부분적분과 각 함수로 계산한다. (2)는 귀류법이다. 결론이 거짓이면 부호 곡률은 최솟점에서 최댓점까지 단조증가, 그 뒤 다음 최솟점까지 단조감소이다. 최솟점과 최댓점에서 곡선이 지나는 두 점을 잇는 직선에 수직인 방향의 높이 함수를 그 직선의 높이만큼 빼면, 강볼록 주기 곡선의 (2)에 의해 이 함수는 두 호에서 서로 반대 부호이다. 그래서 $k_\gamma'$과의 곱에 부호를 맞추면 $0$ 이상인 연속함수가 되고, (1)에 의해 그 적분이 $0$이므로 영함수인데, 평균값 정리로 $0$이 아닌 점을 찾아 모순을 얻는다. (3)은 (2)와 사잇값 정리로 꼭짓점을 넷 얻고 한 주기 안으로 옮긴다.
:::

:::proof
"강볼록 (n)"은 [[strictly-convex-periodic-curve|강볼록 주기 곡선]]의 번호, "꼭짓점 (n)"은 [[vertex-of-a-curve|곡선의 꼭짓점]]의 번호, "주기 (n)"은 [[periodic-curve|주기 곡선]]의 번호, "주기함수 (n)"은 [[periodic-function|주기함수]]의 번호, "평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 번호이다. 정수의 순서는 [[prime-number]]의 (Z1)로 다룬다.

**(1).** $g(t) = \langle \gamma(t), w \rangle - c$로 두면 $g = w_1\gamma_1 + w_2\gamma_2 - c$이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 $g$는 연속미분가능하고 $g'(t) = \langle \gamma'(t), w \rangle$이다. 꼭짓점의 정의 앞의 문장에 의해 $k_\gamma$는 연속미분가능하다. 주기 (1)의 (ii)와 꼭짓점 (3)의 (i)에 의해 $g$와 $k_\gamma$는 $L$-주기이다. [[integration-by-parts|부분적분]]의 (2)를 $F = k_\gamma$, $G = g$, 구간 $\mathbb{R}$에 쓰면
$$
\begin{aligned}
\int_a^{a + L} k_\gamma' g &= k_\gamma(a + L)\,g(a + L) \\
&\quad - k_\gamma(a)\,g(a) \\
&\quad - \int_a^{a + L} k_\gamma g'
\end{aligned}
$$
이고, 주기성에 의해 앞의 두 항은 지워진다. 따라서 $\int_a^{a + L} k_\gamma g' = 0$임을 보이면 된다.

$w = 0_{\mathbb{R}^2}$이면 $g' = 0$이므로 적분은 $0$이다. $w \ne 0_{\mathbb{R}^2}$이라 하자. 단위벡터 $w_0 = w/\lVert w \rVert$에 평면 (7)을 쓰면 $w_0 = (\cos\alpha, \sin\alpha)$인 실수 $\alpha$가 있고, $g'(t) = \lVert w \rVert \langle \gamma'(t), w_0 \rangle$이다. $\theta$를 $\gamma$의 각 함수라 하면([[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (2)의 (i)), 같은 항목의 (5)에 의해 $g'(t) = \lVert w \rVert\, \lVert \gamma'(t) \rVert \cos(\theta(t) - \alpha)$이고, (4)의 (i)에 의해 $\lVert \gamma'(t) \rVert\, k_\gamma(t) = \theta'(t)$이다. 따라서
$$
k_\gamma(t)\, g'(t) = \lVert w \rVert\, \theta'(t) \cos\bigl(\theta(t) - \alpha\bigr)
$$
이다. $F(t) = \lVert w \rVert \sin(\theta(t) - \alpha)$로 두면 [[chain-rule|연쇄법칙]]의 (2)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $F$는 미분가능하고 $F' = k_\gamma g'$이다. 이 함수는 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분학의 기본정리]]의 (2)에 의해
$$
\int_a^{a + L} k_\gamma g' = F(a + L) - F(a)
$$
이다. $m$을 주기 $L$에 대한 $\gamma$의 회전 지수라 하면 [[rotation-index|회전 지수]]의 (1)의 (iii)에 의해 $\theta(a + L) = \theta(a) + 2\pi m$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\sin(\theta(a) - \alpha + 2\pi m) = \sin(\theta(a) - \alpha)$이므로 $F(a + L) = F(a)$이다.

**(2).** 결론이 거짓이라 하자. 곧 $t_1 < t_2 < t_3 < t_4 < t_1 + L$이고 $k_\gamma'$의 부호가 차례로 양, 음, 양, 음인 실수는 없다고 하자. $k$를 $k_\gamma$로 줄여 쓴다.

*첫째 단계: 최솟점과 최댓점.* 꼭짓점 (3)의 (ii)에 의해 $k$가 최솟값을 갖는 실수 $\tau_0$이 있다. $k$는 $[\tau_0, \tau_0 + L]$에서 연속이므로 [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 그 위에서 $k$가 가장 큰 점 $\tau_1 \in [\tau_0, \tau_0 + L]$가 있다. 실수 $t$마다 주기함수 (4)의 (i)에 의해 $\tau_0 + jL \le t < \tau_0 + (j + 1)L$인 정수 $j$가 있고, 주기함수 (2)에 의해 $k(t) = k(t - jL) \le k(\tau_1)$이다. 곧 $k$는 $\tau_1$에서 최댓값을 갖는다. $k$가 상수함수가 아니므로 $k(\tau_0) < k(\tau_1)$이다(같으면 모든 $t$에서 $k(\tau_0) \le k(t) \le k(\tau_1) = k(\tau_0)$이다). 특히 $\tau_1 \ne \tau_0$이고, $k(\tau_0 + L) = k(\tau_0) \ne k(\tau_1)$이므로 $\tau_1 \ne \tau_0 + L$이다. 곧 $\tau_0 < \tau_1 < \tau_0 + L$이다.

*둘째 단계: 단조성.* $k$가 $[\tau_0, \tau_1]$에서 단조증가이고 $[\tau_1, \tau_0 + L]$에서 단조감소임을 보인다.

(가) $\tau_0 \le x < y \le \tau_1$이고 $k(y) < k(x)$라 하자. $k(\tau_0) \le k(y) < k(x)$이므로 $x \ne \tau_0$이고, $k(y) < k(x) \le k(\tau_1)$이므로 $y \ne \tau_1$이다. 곧 $\tau_0 < x < y < \tau_1$이다. [[mean-value-theorem|평균값 정리]]를 네 구간 $[\tau_0, x]$, $[x, y]$, $[y, \tau_1]$, $[\tau_1, \tau_0 + L]$에 쓰면 각 구간의 안쪽에 점 $t_1$, $t_2$, $t_3$, $t_4$가 있어
$$
\begin{aligned}
k'(t_1) &= \frac{k(x) - k(\tau_0)}{x - \tau_0} > 0, \\
k'(t_2) &= \frac{k(y) - k(x)}{y - x} < 0, \\
k'(t_3) &= \frac{k(\tau_1) - k(y)}{\tau_1 - y} > 0, \\
k'(t_4) &= \frac{k(\tau_0 + L) - k(\tau_1)}{\tau_0 + L - \tau_1} < 0
\end{aligned}
$$
이다. 분자의 부호는 차례로 $k(\tau_0) \le k(y) < k(x)$, $k(y) < k(x)$, $k(y) < k(x) \le k(\tau_1)$, $k(\tau_0 + L) = k(\tau_0) < k(\tau_1)$에서 나온다. $\tau_0 < t_1 < x < t_2 < y < t_3 < \tau_1 < t_4 < \tau_0 + L < t_1 + L$이므로 가정과 어긋난다.

(나) $\tau_1 \le x < y \le \tau_0 + L$이고 $k(x) < k(y)$라 하자. $k(x) < k(y) \le k(\tau_1)$이므로 $x \ne \tau_1$이고, $k(\tau_0 + L) = k(\tau_0) \le k(x) < k(y)$이므로 $y \ne \tau_0 + L$이다. 평균값 정리를 $[\tau_0, \tau_1]$, $[\tau_1, x]$, $[x, y]$, $[y, \tau_0 + L]$에 쓰면 각 구간의 안쪽에 점 $t_1$, $t_2$, $t_3$, $t_4$가 있어, (가)와 같은 계산으로 $k'(t_1) > 0$(분자 $k(\tau_1) - k(\tau_0) > 0$), $k'(t_2) < 0$(분자 $k(x) - k(\tau_1) < 0$), $k'(t_3) > 0$(분자 $k(y) - k(x) > 0$), $k'(t_4) < 0$(분자 $k(\tau_0 + L) - k(y) < 0$)이다. $\tau_0 < t_1 < \tau_1 < t_2 < x < t_3 < y < t_4 < \tau_0 + L < t_1 + L$이므로 가정과 어긋난다.

[[derivative|미분]]의 (2)에 의해 $k$를 $[\tau_0, \tau_1]$로 제한한 함수의 도함수는 $k'$의 제한이므로, [[derivative-and-monotonicity|도함수와 단조성]]의 (3)에 의해 $[\tau_0, \tau_1]$의 모든 $t$에서 $0 \le k'(t)$이다. 같은 방법으로 $[\tau_1, \tau_0 + L]$의 모든 $t$에서 $k'(t) \le 0$이다.

*셋째 단계: 직선.* $P = \gamma(\tau_0)$, $Q = \gamma(\tau_1)$로 둔다. 강볼록 (3)에 의해 $\gamma$는 단순 $L$-주기 곡선이고 $\tau_0 \ne \tau_1$은 $[\tau_0, \tau_0 + L)$의 원소이므로 주기 (6)의 (ii)에 의해 $P \ne Q$이다. $u = (Q - P)/\lVert Q - P \rVert$, $w = Ju$로 두면 평면 (6)의 (i)에 의해 $\lVert w \rVert = 1$이고 $\langle u, w \rangle = 0$이다. $c = \langle P, w \rangle$로 두면 $\langle Q, w \rangle - c = \lVert Q - P \rVert \langle u, w \rangle = 0$이다. 강볼록 주기 곡선의 $w$ 방향 높이 함수 $h_w$로 $g(t) = h_w(t) - c$라 두면 $g(\tau_0) = g(\tau_1) = 0$이고, 주기함수의 (2)에 의해 $g(\tau_0 + L) = 0$이다.

$h_w$는 $[\tau_0, \tau_0 + L)$의 서로 다른 두 원소 $\tau_0$, $\tau_1$에서 값 $c$를 가지므로 강볼록 (2)의 (v)에 의해 $h_w$는 $[\tau_0, \tau_0 + L)$에서 $c$를 이 두 점에서만 갖고, $c$는 $h_w$의 최솟값도 최댓값도 아니다. 따라서 열린구간 $(\tau_0, \tau_1)$과 $(\tau_1, \tau_0 + L)$에서 $g$는 $0$이 되지 않는다. $g$는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)에 의해 각 열린구간에서 $g$의 부호는 하나이다(부호가 다른 두 점 사이에 $g$의 영점이 생긴다). $(\tau_0, \tau_1)$에서 $\sigma g > 0$인 $\sigma \in \{1, -1\}$과 $(\tau_1, \tau_0 + L)$에서 $\sigma' g > 0$인 $\sigma' \in \{1, -1\}$을 잡는다.

$\sigma' = \sigma$라 하자. $\sigma = 1$이면 $[\tau_0, \tau_0 + L)$의 모든 $t$에서 $0 \le g(t)$, 곧 $c \le h_w(t)$이다. $h_w$는 $L$-주기이므로 주기함수의 (4)의 (i)과 (2)에 의해 모든 실수 $t$에서 $c \le h_w(t)$이고, $h_w(\tau_0) = c$이므로 $c$는 $h_w$의 최솟값이 되어 어긋난다. $\sigma = -1$이면 같은 방법으로 $c$가 최댓값이 되어 어긋난다. 따라서 $\sigma' = -\sigma$이다.

*넷째 단계: 적분.* $t$에서의 값이 $f(t) = \sigma k'(t) g(t)$인 함수 $f : [\tau_0, \tau_0 + L] \to \mathbb{R}$는 연속이다. $t \in [\tau_0, \tau_1]$이면 $0 \le k'(t)$이고 $0 \le \sigma g(t)$이므로 $0 \le f(t)$이다. $t \in [\tau_1, \tau_0 + L]$이면 $k'(t) \le 0$이고 $\sigma g(t) = -\sigma' g(t) \le 0$이므로 $0 \le f(t)$이다. (1)과 [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해
$$
\begin{aligned}
\int_{\tau_0}^{\tau_0 + L} f &= \sigma \int_{\tau_0}^{\tau_0 + L} k' \cdot \bigl(\langle \gamma, w \rangle - c\bigr) \\
&= 0
\end{aligned}
$$
이다. [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (1)의 (ii)를 $\tau_0 < \tau_0 + L$과 $f$에 쓰면 $[\tau_0, \tau_0 + L]$의 모든 점에서 $f = 0$이다. 그런데 평균값 정리에 의해
$$
k'(t_0) = \frac{k(\tau_1) - k(\tau_0)}{\tau_1 - \tau_0} > 0
$$
인 $t_0 \in (\tau_0, \tau_1)$이 있고, $\sigma g(t_0) > 0$이므로 $f(t_0) > 0$이다. 어긋나므로 (2)가 성립한다.

**(3).** $k_\gamma$가 상수함수이면 꼭짓점 (4)에 의해 모든 실수가 꼭짓점이고, $a$, $a + L/4$, $a + L/2$, $a + 3L/4$는 $[a, a + L)$의 서로 다른 꼭짓점이다.

$k_\gamma$가 상수함수가 아니면 (2)의 $t_1 < t_2 < t_3 < t_4 < t_1 + L$을 잡는다. 꼭짓점 (3)의 (i)에 의해 $k_\gamma'(t_1 + L) = k_\gamma'(t_1) > 0$이다. $k_\gamma'$은 연속이므로 사잇값 정리의 (1)과 (3)을 $[t_1, t_2]$, $[t_2, t_3]$, $[t_3, t_4]$, $[t_4, t_1 + L]$에 쓰면 $k_\gamma'(s_i) = 0$인 $s_1 \in (t_1, t_2)$, $s_2 \in (t_2, t_3)$, $s_3 \in (t_3, t_4)$, $s_4 \in (t_4, t_1 + L)$가 있다. 이들은 꼭짓점이고 $s_1 < s_2 < s_3 < s_4 < t_1 + L < s_1 + L$이다.

주기함수 (4)의 (i)에 의해 $i = 1, 2, 3, 4$마다 $a + j_iL \le s_i < a + (j_i + 1)L$인 정수 $j_i$가 있고, $r_i = s_i - j_iL \in [a, a + L)$은 꼭짓점 (3)의 (i)에 의해 꼭짓점이다. $i < l$이고 $r_i = r_l$이면 $s_l - s_i = (j_l - j_i)L$인데 $0 < s_l - s_i < L$이므로 $0 < j_l - j_i < 1$이 되어 (Z1)과 어긋난다. 따라서 $r_1$, $r_2$, $r_3$, $r_4$는 $[a, a + L)$의 서로 다른 꼭짓점이다.
:::

## 예시와 반례

:::example[타원에서는 꼭짓점이 정확히 넷이다]
[[examples-of-vertices|꼭짓점의 예]]가 계산하듯, $a > b > 0$이고 $\gamma(t) = (a\cos t, b\sin t)$이면 $\gamma$는 강볼록 $2\pi$-주기 곡선이고 $[0, 2\pi)$의 꼭짓점은 정확히 $0$, $\pi/2$, $\pi$, $3\pi/2$이다. 곧 (3)의 "넷"은 "다섯"으로 바꿀 수 없다.
:::

:::counterexample[회전 지수가 2 이면 꼭짓점이 둘뿐일 수 있다]
리마송 $\gamma(t) = \bigl((1 + 2\cos t)\cos t,\ (1 + 2\cos t)\sin t\bigr)$은 [[examples-of-rotation-index|회전 지수의 예]]의 (6)에 의해 부호 곡률이 늘 양수인 $2\pi$-주기 정칙 곡선이고, 주기 $2\pi$에 대한 회전 지수는 $2$이다. [[vertex-of-a-curve|곡선의 꼭짓점]]의 (5)에 의해 $[0, 2\pi)$에 있는 꼭짓점은 $0$과 $\pi$ 둘뿐이다. 그래서 (3)에서 "강볼록"을 "부호 곡률이 늘 양수"로 바꿀 수 없다. 증명에서 이 곡선이 걸리는 곳은 셋째 단계이다. 부호 곡률의 최솟점 $\gamma(0) = (3, 0)$과 최댓점 $\gamma(\pi) = (1, 0)$을 잇는 직선은 $x$축이고, 이 곡선은 $x$축과 $[0, 2\pi)$의 네 시각 $0$, $2\pi/3$, $\pi$, $4\pi/3$에서 만난다.
:::

## 역사와 맥락

네 꼭짓점 정리는 무코파디아야(Syamadas Mukhopadhyaya)가 1909년에 곡률이 늘 양수인 볼록 곡선에 대해 처음 증명했고, 크네저(Adolf Kneser)가 1912년에 모든 단순 닫힌 평면 곡선으로 넓혔다. DeTurck, Gluck, Pomerleano, Vick 의 해설 "The Four Vertex Theorem and its Converse"(arXiv:math/0609268)가 이 역사를 적는다. 같은 해설은 반례를 만들어 보려는 시도에서 시작한다. 반례라면 곡률의 최솟점과 최댓점이 하나씩이고 그 사이에서 단조여야 하는데, 원호를 이어 그런 곡선을 만들려 하면 닫히지 않는다. 자기 교차를 허락하면 리마송이 그런 곡선이 된다.

Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 단순 닫힌 곡선 전체에 대한 네 꼭짓점 정리를, 접촉원이 곡선을 네 점에서 받친다는 더 강한 정리로 증명한다. 그 증명은 곡선이 둘러싼 영역 안의 원을 쓴다. 이 항목은 둘러싼 영역을 쓰지 않으려고 정리를 강볼록 곡선으로 좁히고, 적분 항등식 (1)에 기대는 증명을 썼다.

## 확인 질문

:::check[(2)의 증명의 넷째 단계에서 $f$의 적분이 $0$이라는 것만으로 모순이 나오는가?]
아니다. $0$ 이상인 연속함수의 적분이 $0$이면 그 함수가 영함수라는 것([[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (1)의 (ii))과, $f$가 $0$이 아닌 점 $t_0$이 있다는 것이 함께 있어야 한다. $t_0$은 평균값 정리로 얻고, 그 자리에서 $k(\tau_0) < k(\tau_1)$, 곧 부호 곡률이 상수가 아니라는 가정이 쓰인다.
:::

:::check[부호 곡률이 늘 양수인 $3$번 연속미분가능한 $L$-주기 정칙 곡선이 단순 $L$-주기 곡선이면 (3)을 쓸 수 있는가?]
그렇다. [[strictly-convex-periodic-curve|강볼록 주기 곡선]]의 (5)에 의해 부호 곡률이 늘 양수인 $L$-주기 정칙 곡선이 강볼록인 것은 정확히 단순 $L$-주기 곡선일 때이므로, 이 곡선은 강볼록이고 (3)에 의해 모든 $[a, a + L)$에 서로 다른 꼭짓점이 넷 이상 있다. 반례의 리마송은 단순이 아니어서 이 경우에 들지 않는다.
:::
