---
title: 계량으로 잰 곡선의 길이
title_en: "Length of a Curve in a Riemannian Metric"
aliases: ["리만 계량의 길이", "계량으로 잰 길이", "단위 속력으로 다시 매기기", "length of a curve in a Riemannian manifold", "unit-speed reparametrization"]
kind: definition
field: differential-geometry
msc: ["53B20", "53C20"]
level: undergrad
summary: "리만 다양체 안의 조각마다 연속미분가능한 곡선의 길이를 속도의 계량에 대한 노름의 적분으로 정의한다. 잇기, 뒤집기, 다시 매기기에서의 성질과 계량을 보존하는 사상이 길이를 보존한다는 것, 표준 길이와 견주는 부등식, 단위 속력으로 다시 매기기, 길이를 고르게 나누는 법을 증명한다."
requires: [smooth-manifold-in-rn, riemannian-metric, piecewise-continuously-differentiable-curve, length-of-a-curve, curve-on-a-closed-interval, piecewise-c1-function, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, riemannian-metric-examples, local-parametrization-of-a-manifold, isometry-of-riemannian-manifolds, arc-length-function, chain-rule-along-a-curve, change-of-variables, intermediate-value-theorem-for-connected-spaces, closed-subset-of-compact, extreme-value-theorem-for-compact-spaces]
proof: full
sources:
  - ref: bishop-riemannian-geometry
    loc: "1.2 Length of Curves, p.7; 1.3 Distance, Lemma 1.16, p.8"
    checked: original
    note: "출처는 접벡터의 크기를 재는 더 일반적인 함수 L 로 조각마다 C¹ 인 곡선의 길이를 정하고, 매개화에 무관하며 잇기에 대해 더해진다고 적는다. 증명은 치환 공식으로 쉽게 나온다는 말로 줄인다. (5)는 Lemma 1.16 의 부등식에 해당한다."
  - ref: martelli-geometric-topology
    loc: "1.2.1 Metric tensor, p.16"
    checked: original
    note: "출처는 미분가능한 곡선의 길이를 속도의 노름의 적분으로 정하고 다시 매기기에 무관하다고 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 길이 함수의 기호 충돌, 인용 번호 하나, 반례의 빠진 까닭을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$N$, $N'$, $m$, $m'$은 자연수이고 $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이며 $|v|_g$는 그 노름이다. $a < b$는 실수이다. 조각마다 연속미분가능한 곡선은 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]], 그 길이 $\ell(\gamma)$는 [[length-of-a-curve|곡선의 길이]]의 (7), 뒤집은 곡선 $\gamma^-$와 상수 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. $\mathsf{PC}^1[a, b]$, 조각마다 연속인 함수와 그 적분, 한쪽 값 $f(c\pm)$, "유한 개의 점을 빼고"는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. 접공간은 [[tangent-space-of-a-manifold|다양체의 접공간]], 미분 $d_pF$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것이다.

**$M$ 안의 곡선.** $\gamma : [a, b] \to \mathbb{R}^N$이 조각마다 연속미분가능한 곡선이고 값이 모두 $M$에 들면 $\gamma$를 $M$ 안의 **조각마다 연속미분가능한 곡선**이라 하고 $\gamma : [a, b] \to M$으로 쓴다. $p = \gamma(a)$, $q = \gamma(b)$이면 $\gamma$를 $p$에서 $q$로 가는 곡선이라 한다. 성분마다 한쪽 값을 모은 벡터를 $\gamma'(c+)$($a \le c < b$), $\gamma'(c-)$($a < c \le b$)로 쓴다. 이것을 $\gamma$의 **한쪽 속도**라 한다.

**길이.** 아래 (1)에 의해 유한 개의 점을 뺀 $t$에서 $\gamma'(t) \in T_{\gamma(t)}M$이고, $t$에서의 값이 $|\gamma'(t)|_g$인 함수는 조각마다 연속이다. 실수
$$
\ell_g(\gamma) = \int_a^b |\gamma'(t)|_g\,dt
$$
를 $\gamma$의 **$g$에 대한 길이**라 한다.

다음이 성립한다. 아래에서 $\gamma : [a, b] \to M$은 조각마다 연속미분가능한 곡선이다.

1. (정해진다)
   - (i) $\gamma$가 $t$에서 미분가능하면 $\gamma'(t) \in T_{\gamma(t)}M$이고, 모든 한쪽 속도 $\gamma'(c\pm)$는 $T_{\gamma(c)}M$의 원소이다. $|\gamma'|_g$는 조각마다 연속이고 그 한쪽 값은 $|\gamma'(c\pm)|_g$이다.
   - (ii) $0 \le \ell_g(\gamma)$이다. $g$가 유도 계량([[riemannian-metric-examples|리만 계량의 예]]의 (1)의 (i))이면 $\ell_g(\gamma) = \ell(\gamma)$이다.
   - (iii) $\psi : U \to \mathbb{R}^N$이 $M$의 [[local-parametrization-of-a-manifold|국소 매개화]]이고 $\gamma$의 상이 $\psi(U)$에 포함되면, $x = \psi^{-1} \circ \gamma : [a, b] \to \mathbb{R}^m$은 조각마다 연속미분가능한 곡선이고
     $$
     \begin{aligned}
     &\ell_g(\gamma) = \int_a^b \Bigl(\sum_{i=1}^{m}\sum_{j=1}^{m} \\
     &\quad g^\psi_{ij}(x(t))x_i'(t)x_j'(t)\Bigr)^{1/2}dt
     \end{aligned}
     $$
     이다.
2. (잇기, 뒤집기, 다시 매기기)
   - (i) $a \le c < d \le b$이면 $\gamma|_{[c, d]}$는 $M$ 안의 조각마다 연속미분가능한 곡선이고, $a < c < b$이면 $\ell_g(\gamma) = \ell_g(\gamma|_{[a, c]}) + \ell_g(\gamma|_{[c, b]})$이다.
   - (ii) $b < c$이고 $\delta : [b, c] \to M$이 조각마다 연속미분가능하며 $\gamma(b) = \delta(b)$이면, $[a, b]$에서 $\gamma$, $[b, c]$에서 $\delta$인 곡선은 $M$ 안의 조각마다 연속미분가능한 곡선이고 길이는 $\ell_g(\gamma) + \ell_g(\delta)$이다.
   - (iii) $\gamma^-$는 $M$ 안의 조각마다 연속미분가능한 곡선이고 $\ell_g(\gamma^-) = \ell_g(\gamma)$이다.
   - (iv) $c < d$이고 $h \in \mathsf{PC}^1[c, d]$가 $h(c) = a$, $h(d) = b$이고 모든 한쪽 값에서 $h'(s\pm) > 0$이면, $\gamma \circ h : [c, d] \to M$은 조각마다 연속미분가능하고 $\ell_g(\gamma \circ h) = \ell_g(\gamma)$이다. 특히 $[a, b]$를 다른 닫힌구간으로 바꾸는 일차 다시 매기기는 길이를 바꾸지 않는다.
3. (길이가 $0$인 곡선) $\ell_g(\gamma) = 0$인 것은 정확히 $\gamma$가 상수 곡선일 때이다.
4. (사상으로 옮기기) $M' \subseteq \mathbb{R}^{N'}$이 $m'$차원 다양체이고 $g'$이 그 위의 리만 계량이며 $F : M \to M'$이 매끄럽다고 하자. $F \circ \gamma$는 $M'$ 안의 조각마다 연속미분가능한 곡선이고, 유한 개의 점을 빼고 $(F \circ \gamma)'(t) = d_{\gamma(t)}F(\gamma'(t))$이다. 한쪽 속도에서도 같은 식이 성립한다.
   - (i) $\Lambda \ge 0$이고 모든 $t \in [a, b]$와 $v \in T_{\gamma(t)}M$에서 $|d_{\gamma(t)}F(v)|_{g'} \le \Lambda|v|_g$이면 $\ell_{g'}(F \circ \gamma) \le \Lambda\,\ell_g(\gamma)$이다.
   - (ii) $F$가 [[isometry-of-riemannian-manifolds|계량을 보존]]하면 $\ell_{g'}(F \circ \gamma) = \ell_g(\gamma)$이다.
   - (iii) $c > 0$이 실수이면 $\ell_{cg}(\gamma) = \sqrt{c}\,\ell_g(\gamma)$이다.
5. (표준 길이와 견주기) $C \subseteq M$이고 $0 < c \le c'$이며 모든 $p \in C$와 $v \in T_pM$에서 $c\lVert v \rVert \le |v|_g \le c'\lVert v \rVert$라 하자. $\gamma$의 상이 $C$에 포함되면 $c\,\ell(\gamma) \le \ell_g(\gamma) \le c'\,\ell(\gamma)$이다. $C$가 콤팩트이면 이런 $c$, $c'$이 있다.
6. (길이 함수와 단위 속력) $s_{g,\gamma}(a) = 0$이고 $a < t \le b$에서 $s_{g,\gamma}(t) = \ell_g(\gamma|_{[a, t]})$인 함수 $s_{g,\gamma} : [a, b] \to \mathbb{R}$를 $\gamma$의 **$g$에 대한 길이 함수**라 하자. $g$가 유도 계량이고 $\gamma$가 연속미분가능하면 이것은 [[arc-length-function|호의 길이 함수]]이다.
   - (i) $s_{g,\gamma} \in \mathsf{PC}^1[a, b]$이고 $s_{g,\gamma}'(c\pm) = |\gamma'(c\pm)|_g$이다. $s_{g,\gamma}$는 연속이고 단조증가이며, $a \le c < d \le b$이면 $s_{g,\gamma}(d) - s_{g,\gamma}(c) = \ell_g(\gamma|_{[c, d]})$이다.
   - (ii) 모든 한쪽 속도가 $0$이 아니라 하고 $\ell = \ell_g(\gamma)$라 하자. 그러면 $\ell > 0$이고, $s_{g,\gamma} : [a, b] \to [0, \ell]$은 전단사이며, $\gamma \circ s_{g,\gamma}^{-1} : [0, \ell] \to M$은 $\gamma(a)$에서 $\gamma(b)$로 가는 조각마다 연속미분가능한 곡선이고 그 한쪽 속도의 $g$에 대한 노름은 모두 $1$이다. 이것을 $\gamma$를 **단위 속력으로 다시 매긴 곡선**이라 한다.
7. (고르게 나누기) $\ell = \ell_g(\gamma) > 0$이고 $n$이 자연수라 하자. $0 \le i < n$에서 $t_i = \min\{t \in [a, b] : s_{g,\gamma}(t) = i\ell/n\}$이 있고, $t_n = b$로 두면 $a = t_0 < t_1 < \cdots < t_n = b$이며 모든 $1 \le i \le n$에서 $\ell_g(\gamma|_{[t_{i-1}, t_i]}) = \ell/n$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a manifold of positive dimension $m$ with a Riemannian metric $g$, and let $a < b$ be real.

**Curves in $M$.** A piecewise continuously differentiable curve $\gamma : [a, b] \to \mathbb{R}^N$ with all values in $M$ is called a **piecewise continuously differentiable curve in $M$**, written $\gamma : [a, b] \to M$. It goes from $p$ to $q$ if $p = \gamma(a)$ and $q = \gamma(b)$. The vectors $\gamma'(c+)$ ($a \le c < b$) and $\gamma'(c-)$ ($a < c \le b$), formed from the one-sided values of the components, are its **one-sided velocities**.

**Length.** By (1), $\gamma'(t) \in T_{\gamma(t)}M$ except at finitely many $t$, and the function with value $|\gamma'(t)|_g$ is piecewise continuous. The **length of $\gamma$ with respect to $g$** is $\ell_g(\gamma) = \int_a^b |\gamma'(t)|_g\,dt$.

Below $\gamma : [a, b] \to M$ is a piecewise continuously differentiable curve.

1. (Well defined)
   - (i) If $\gamma$ is differentiable at $t$, then $\gamma'(t) \in T_{\gamma(t)}M$; all one-sided velocities $\gamma'(c\pm)$ lie in $T_{\gamma(c)}M$. The function $|\gamma'|_g$ is piecewise continuous with one-sided values $|\gamma'(c\pm)|_g$.
   - (ii) $0 \le \ell_g(\gamma)$. If $g$ is the induced metric, $\ell_g(\gamma) = \ell(\gamma)$.
   - (iii) If $\psi : U \to \mathbb{R}^N$ is a local parametrization of $M$ and the image of $\gamma$ lies in $\psi(U)$, then $x = \psi^{-1} \circ \gamma : [a, b] \to \mathbb{R}^m$ is a piecewise continuously differentiable curve and $\ell_g(\gamma) = \int_a^b Q(t)^{1/2}\,dt$, where $Q(t) = \sum_{i}\sum_{j} g^\psi_{ij}(x(t))x_i'(t)x_j'(t)$.
2. (Joining, reversing, reparametrizing)
   - (i) If $a \le c < d \le b$, $\gamma|_{[c, d]}$ is a piecewise continuously differentiable curve in $M$; if $a < c < b$, $\ell_g(\gamma) = \ell_g(\gamma|_{[a, c]}) + \ell_g(\gamma|_{[c, b]})$.
   - (ii) If $b < c$, $\delta : [b, c] \to M$ is piecewise continuously differentiable and $\gamma(b) = \delta(b)$, the curve equal to $\gamma$ on $[a, b]$ and to $\delta$ on $[b, c]$ is a piecewise continuously differentiable curve in $M$ of length $\ell_g(\gamma) + \ell_g(\delta)$.
   - (iii) The reversed curve $\gamma^-$ is a piecewise continuously differentiable curve in $M$ and $\ell_g(\gamma^-) = \ell_g(\gamma)$.
   - (iv) Let $c < d$ and let $h \in \mathsf{PC}^1[c, d]$ satisfy $h(c) = a$, $h(d) = b$ and $h'(s\pm) > 0$ for all one-sided values. Then $\gamma \circ h : [c, d] \to M$ is piecewise continuously differentiable and $\ell_g(\gamma \circ h) = \ell_g(\gamma)$. In particular an affine change of the parameter interval does not change the length.
3. (Length zero) $\ell_g(\gamma) = 0$ if and only if $\gamma$ is constant.
4. (Images under maps) Let $M' \subseteq \mathbb{R}^{N'}$ be a manifold of positive dimension $m'$ with a Riemannian metric $g'$ and let $F : M \to M'$ be smooth. Then $F \circ \gamma$ is a piecewise continuously differentiable curve in $M'$, and $(F \circ \gamma)'(t) = d_{\gamma(t)}F(\gamma'(t))$ except at finitely many $t$. The same formula holds for one-sided velocities.
   - (i) If $\Lambda \ge 0$ and $|d_{\gamma(t)}F(v)|_{g'} \le \Lambda|v|_g$ for all $t \in [a, b]$ and $v \in T_{\gamma(t)}M$, then $\ell_{g'}(F \circ \gamma) \le \Lambda\,\ell_g(\gamma)$.
   - (ii) If $F$ preserves the metric, $\ell_{g'}(F \circ \gamma) = \ell_g(\gamma)$.
   - (iii) For real $c > 0$, $\ell_{cg}(\gamma) = \sqrt{c}\,\ell_g(\gamma)$.
5. (Comparison with the standard length) Let $C \subseteq M$ and $0 < c \le c'$ be such that $c\lVert v \rVert \le |v|_g \le c'\lVert v \rVert$ for all $p \in C$, $v \in T_pM$. If the image of $\gamma$ lies in $C$, then $c\,\ell(\gamma) \le \ell_g(\gamma) \le c'\,\ell(\gamma)$. If $C$ is compact, such $c$, $c'$ exist.
6. (Length function and unit speed) Let $s_{g,\gamma} : [a, b] \to \mathbb{R}$, the **length function of $\gamma$ with respect to $g$**, be given by $s_{g,\gamma}(a) = 0$ and $s_{g,\gamma}(t) = \ell_g(\gamma|_{[a, t]})$ for $a < t \le b$. For the induced metric and a continuously differentiable $\gamma$ this is the arc length function.
   - (i) $s_{g,\gamma} \in \mathsf{PC}^1[a, b]$ and $s_{g,\gamma}'(c\pm) = |\gamma'(c\pm)|_g$. It is continuous and nondecreasing, and $s_{g,\gamma}(d) - s_{g,\gamma}(c) = \ell_g(\gamma|_{[c, d]})$ for $a \le c < d \le b$.
   - (ii) Suppose no one-sided velocity is $0$, and let $\ell = \ell_g(\gamma)$. Then $\ell > 0$, $s_{g,\gamma} : [a, b] \to [0, \ell]$ is bijective, and $\gamma \circ s_{g,\gamma}^{-1} : [0, \ell] \to M$ is a piecewise continuously differentiable curve from $\gamma(a)$ to $\gamma(b)$ all of whose one-sided velocities have norm $1$ with respect to $g$. It is the **unit-speed reparametrization** of $\gamma$.
7. (Equal division) Let $\ell = \ell_g(\gamma) > 0$ and let $n$ be a positive integer. For $0 \le i < n$ the minimum $t_i = \min\{t \in [a, b] : s_{g,\gamma}(t) = i\ell/n\}$ exists, and with $t_n = b$ we have $a = t_0 < t_1 < \cdots < t_n = b$ and $\ell_g(\gamma|_{[t_{i-1}, t_i]}) = \ell/n$ for all $1 \le i \le n$.
:::

## 직관

속도계를 보며 달린 거리를 구하는 일과 같습니다. 순간마다 속도의 크기를 재어 시간으로 적분하면 달린 거리입니다. 여기서는 속도계가 계량 $g$로 만들어져 있어, 같은 화살표라도 어디에 있는지에 따라 눈금이 다르게 나옵니다.

꺾인 점에서는 속도가 정해지지 않지만 그런 점은 유한 개이므로 적분에 영향을 주지 않습니다. 꺾인 곡선을 허락하면 두 곡선을 이어 붙인 것이 다시 같은 종류의 곡선이 되어 편합니다. 길이는 지나간 길의 성질이지 얼마나 빨리 지나갔는지의 성질이 아닙니다. 그래서 멈추지 않고 달리는 곡선은 처음부터 속력이 $1$인 것으로 바꾸어 놓고 생각할 수 있습니다.

(7)은 길을 길이가 같은 $n$개의 토막으로 자르는 것입니다. 중간에 멈춰 선 곡선에서는 길이 함수의 값이 같은 시각이 여럿일 수 있으므로 그 가운데 가장 이른 것을 고릅니다.

## 증명

:::idea
속도가 접벡터라는 것은 매개화의 역으로 곡선을 옮겨 보면 나온다. 그 밖의 것은 조각마다 연속인 함수의 적분에 관한 성질을 $|\gamma'|_g$에 쓴 것이다.
:::

:::hint
$\psi$가 $\gamma(t)$ 근방의 국소 매개화이면 $\gamma = \psi \circ (\psi^{-1} \circ \gamma)$이다. 안쪽의 곡선은 $t$에서 미분가능한가?
:::

:::proof
아래에서 "계량 (n)"은 [[riemannian-metric|리만 계량]], "PC (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. $\gamma$는 점이 $x_0, \dots, x_r$인 분할 $P$에 대해 조각마다 연속미분가능하고 $I_i = [x_{i-1}, x_i]$, $\gamma_i = \gamma|_{I_i}$라 하자. PC (13)에 의해 $\gamma$의 성분은 모두 $P$에 대해 조각마다 연속미분가능하다. 이 분할 $P$는 아래의 모든 번호에서 쓴다.

**(1).** (i) $J \subseteq [a, b]$가 구간이고 $t \in J$이며 $\gamma|_J$가 $t$에서 미분가능하고 그 미분계수가 $w$라 하자. $\psi : U \to \mathbb{R}^N$을 $\gamma(t)$ 근방의 국소 매개화라 하자. $\psi^{-1} : \psi(U) \to U$는 매끄러우므로([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)) $\gamma(t)$를 품는 $\mathbb{R}^N$의 열린집합 $W$에서 매끄러운 연장 $\Psi : W \to \mathbb{R}^m$을 갖는다. $\gamma$는 연속이고 $\psi(U)$는 $M$에서 열려 있으므로, $t$를 품고 $J$에서 열린 구간 $J_0$가 있어 $s \in J_0$이면 $\gamma(s) \in W \cap \psi(U)$이다. $x = \Psi \circ \gamma|_{J_0}$는 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해 $t$에서 미분가능하고, $J_0$에서 $\gamma = \psi \circ x$이므로 같은 번호에 의해
$$
w = D\psi(x(t))x'(t)
$$
이다. 오른쪽은 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (2)에 의해 $T_{\gamma(t)}M$의 원소이다. $J = [a, b]$로 두면 첫 문장이 나온다. $J = I_i$로 두면 $\gamma_i'(t) \in T_{\gamma(t)}M$이고, PC (1)의 (i)과 (5)의 (ii)에 의해 모든 한쪽 속도는 이런 $\gamma_i'(c)$이다.

$\gamma_i$와 $\gamma_i'$은 $I_i$에서 연속이므로 계량 (3)의 (iii)에 의해 $t$에서의 값이 $|\gamma_i'(t)|_g$인 함수는 $I_i$에서 연속이다. $I_i$의 안쪽에서 이것은 $|\gamma'(t)|_g$와 같으므로 $|\gamma'|_g$는 $P$에 대해 조각마다 연속이고, 그 $i$번째 연속함수는 $|\gamma_i'|_g$이며 한쪽 값은 $|\gamma'(c\pm)|_g$이다.

(ii) $0 \le |\gamma'|_g$이므로 PC (3)의 (iii)에 의해 $0 \le \ell_g(\gamma)$이다. $g$가 유도 계량이면 $|\gamma_i'|_g = \lVert \gamma_i' \rVert$이고, PC (3)의 (i)에 의해 $\ell_g(\gamma) = \sum_i \ell(\gamma_i)$이며 이것은 곡선의 길이의 (7)의 $\ell(\gamma)$이다.

(iii) (i)의 증명에서 $x$는 각 $I_i$의 모든 점에서 미분가능하고 $x' = D\Psi(\gamma)\gamma_i'$은 연속이므로 $x$는 조각마다 연속미분가능하다. $\gamma_i' = D\psi(x)x'$이므로 계량 (2)의 (i)에서 식이 나온다.

**(2).** (i)은 PC (9)의 (i)과 (3)의 (ii)이고, (ii)는 PC (9)의 (ii)와 (3)의 (ii)이다.

(iii) $\gamma^-(t) = \gamma(a + b - t)$는 점이 $a + b - x_r, \dots, a + b - x_0$인 분할에 대해 조각마다 연속미분가능하고 유한 개의 점을 빼고 $|(\gamma^-)'(t)|_g = |\gamma'(a + b - t)|_g$이다. 조각마다 $t$를 $a + b - t$로 바꾸는 치환([[change-of-variables|치환적분]]의 (3))을 하고 더하면 된다.

(iv) PC (12)를 $h$에 쓰면 $h^{-1} \in \mathsf{PC}^1[a, b]$이고 그 한쪽 값은 모두 양수이다. 이제 PC (12)를 $h^{-1}$에 쓰면 $\gamma$의 성분마다 $\gamma_k \circ (h^{-1})^{-1} = \gamma_k \circ h \in \mathsf{PC}^1[c, d]$이다. $h$는 순증가이므로 유한 개의 점을 빼고 $(\gamma \circ h)'(s) = h'(s)\gamma'(h(s))$이고, $h'(s) > 0$이므로 $|(\gamma \circ h)'(s)|_g = |\gamma'(h(s))|_gh'(s)$이다. PC (12)의 치환 공식을 $q = |\gamma'|_g$에 쓰면 등식을 얻는다.

**(3).** 상수 곡선이면 $\gamma' = 0$이므로 길이가 $0$이다. 거꾸로 $\ell_g(\gamma) = 0$이면 PC (4)에 의해 $|\gamma'|_g$가 연속인 모든 점에서 $\gamma'(t) = 0$이다. 이런 점은 유한 개의 점을 뺀 모든 점이므로 PC (6)에 의해 $\gamma$의 성분은 모두 상수함수이다.

**(4).** $t \in I_i$라 하고 $\tilde{F}$를 $\gamma(t)$ 근방에서의 $F$의 매끄러운 연장이라 하자. 곡선을 따른 연쇄법칙의 (1)에 의해 $F \circ \gamma_i = \tilde{F} \circ \gamma_i$는 $t$에서 미분가능하고 미분계수는 $D\tilde{F}(\gamma(t))\gamma_i'(t)$이다. $\gamma_i'(t) \in T_{\gamma(t)}M$이므로 이것은 $d_{\gamma(t)}F(\gamma_i'(t))$이다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)). $D\tilde{F}$와 $\gamma_i'$이 연속이므로 $(F \circ \gamma_i)'$은 연속이다. 따라서 $F \circ \gamma$는 $P$에 대해 조각마다 연속미분가능하고 두 식이 성립한다.

(i)은 PC (3)의 (iii)이다. (ii)에서는 두 피적분함수가 유한 개의 점을 빼고 같다. (iii)은 $|v|_{cg} = \sqrt{c}\,|v|_g$(리만 계량의 예의 (5))와 PC (3)의 (ii)이다.

**(5).** 유한 개의 점을 빼고 $c\lVert \gamma'(t) \rVert \le |\gamma'(t)|_g \le c'\lVert \gamma'(t) \rVert$이므로 적분하면 된다((1)의 (ii)와 PC (3)의 (iii)). 마지막 문장은 계량 (4)의 (i)이다.

**(6).** (i) $s_{g,\gamma}(t) = \int_a^t |\gamma'|_g$이므로 앞의 두 문장은 PC (7)과 (1)의 (i)이다. 마지막 식은 (2)의 (i)이고, 오른쪽이 $0$ 이상이므로 $s_{g,\gamma}$는 단조증가이다.

(ii) $s_{g,\gamma}'(c\pm) = |\gamma'(c\pm)|_g > 0$이므로 PC (12)에 의해 $s_{g,\gamma}$는 순증가이고 상이 $[0, \ell]$이다. 따라서 $\ell > 0$이다. 같은 번호에 의해 $s_{g,\gamma}^{-1} \in \mathsf{PC}^1[0, \ell]$이고 그 한쪽 값은 $|\gamma'(c\pm)|_g^{-1}$이며 $\gamma \circ s_{g,\gamma}^{-1}$의 성분은 $\mathsf{PC}^1[0, \ell]$에 든다. 한쪽 속도는 $|\gamma'(c\pm)|_g^{-1}\gamma'(c\pm)$이므로 그 노름은 $1$이다.

**(7).** $s_{g,\gamma}$는 연속이고 $s_{g,\gamma}(a) = 0$, $s_{g,\gamma}(b) = \ell$이다. $0 \le i < n$이면 $0 \le i\ell/n < \ell$이므로 [[intermediate-value-theorem-for-connected-spaces|연결공간에서의 사잇값 정리]]의 (3)에 의해($i = 0$이면 $t = a$) $\{t \in [a, b] : s_{g,\gamma}(t) = i\ell/n\}$은 공집합이 아니다. 이 집합은 연속함수의 한 값의 역상이므로 $[a, b]$에서 닫혀 있고 콤팩트이며, 따라서 가장 작은 원소를 갖는다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1), [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). $i = 0$이면 그것은 $a$이다. $0 \le i \le n$에서 $s_{g,\gamma}(t_i) = i\ell/n$이고 $s_{g,\gamma}$는 단조증가이므로 $t_{i-1} < t_i$이다. 길이의 식은 (6)의 (i)이다.
:::

## 예시와 반례

:::example[상반공간에서 위로 곧게 오르기]
$\mathsf{U}^2$의 계량은 $|v|_g = \lVert v \rVert / p_2$입니다. $0 < a < b$이고 $\gamma(t) = (0, t)$ ($a \le t \le b$)이면
$$
\ell_g(\gamma) = \int_a^b \frac{1}{t}\,dt = \ln\frac{b}{a}
$$
입니다. $s_{g,\gamma}(t) = \ln(t/a)$이므로 단위 속력으로 다시 매긴 곡선은 $s$에서의 값이 $(0, a\exp(s))$인 곡선입니다. 같은 길이만큼 오를 때마다 높이는 일정한 배로 늘어납니다.
:::

:::example[구면의 위도선]
$0 < s < \pi$를 고정하고 유도 계량을 준 $\mathbb{S}^2$에서 $\gamma(t) = (\sin s\cos t, \sin s\sin t, \cos s)$ ($0 \le t \le 2\pi$)라 하면 $|\gamma'(t)|_g = \sin s$이므로 길이는 $2\pi\sin s$입니다. 적도 $s = \pi/2$에서 가장 길고 $2\pi$입니다.
:::

:::counterexample[멈추는 곡선은 단위 속력으로 다시 매기지 못할 수 있다]
유도 계량을 준 $\mathbb{R}^2$에서 $[-1, 1]$ 위의 곡선을 $t \le 0$이면 $\gamma(t) = (0, 0)$, $t \ge 0$이면 $\gamma(t) = (t, 0)$으로 정합시다. 길이는 $1$이지만 $[-1, 0]$에서 속도가 $0$입니다. $s_{g,\gamma}$는 $[-1, 0]$에서 값이 $0$이므로 단사가 아니고 역함수가 없습니다. (6)의 (ii)의 가정이 성립하지 않는 경우입니다.
:::

## 확인 질문

:::check[앞의 멈추는 곡선을 $n = 2$로 고르게 나누면 $t_0$, $t_1$, $t_2$는 얼마인가?]
$\ell = 1$이고 $t_0 = -1$, $t_1 = 1/2$, $t_2 = 1$입니다. $s_{g,\gamma}(t) = 0$인 $t$는 $[-1, 0]$의 모든 점이지만 그 가운데 가장 작은 $-1$을 고릅니다. 두 조각의 길이는 모두 $1/2$입니다.
:::

:::check[$\gamma$의 상이 한 점이 아니면 $\ell_g(\gamma) > 0$인가?]
그렇습니다. 상이 한 점이 아니면 상수 곡선이 아니므로 (3)에 의해 길이가 $0$이 아니고, 길이는 $0$ 이상이므로 양수입니다. 이것은 두 끝점이 같은 곡선에서도 성립합니다.
:::
