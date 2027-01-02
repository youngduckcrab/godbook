---
title: 호프의 경계점 보조정리와 강한 최대 원리
title_en: The Hopf Boundary Point Lemma and the Strong Maximum Principle
aliases: [호프 보조정리, 경계점 보조정리, 강한 최대 원리, Hopf lemma, boundary point lemma, strong maximum principle]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "35J15", "35J25"]
level: grad
summary: "타원형 부등식을 만족하는 함수가 공의 안에서 경계의 한 점의 값보다 늘 작으면, 그 점에서 안으로 들어갈 때 거리의 상수배 이상으로 줄어든다. 이것으로 연결 열린집합의 안에서 최댓값을 가지면 상수라는 강한 최대 원리와, 경계까지 미분가능하다고 가정하지 않은 노이만 문제의 유일성을 얻는다. 꼭짓점에서는 거짓이다."
requires: [maximum-principle-for-elliptic-operators, open-ball, standard-inner-product, zero-derivative-on-connected-open-set, bounded-domain-with-smooth-boundary, connected-component, boundary-value-problems-for-the-laplacian, connected-space, harnack-inequality-in-rn, harmonic-function-in-rn]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Strong Maximum Principle 소절, 강한 최대 원리(label ellStrongMaxA) elliptic.tex:6463–6612, (label ellStrongMaxB) elliptic.tex:6621–6681, 경계의 최댓점에서의 방향도함수(label dirDerMaxA 와 그다음 정리) elliptic.tex:6703–6845"
    checked: original
    note: "출처의 연산자는 발산꼴이고 이계 항 앞에 음의 부호가 있어 부등호가 반대이다. 출처는 계수의 연속미분가능성과 영역의 경계가 두 번 연속미분가능하다는 것을 가정하고, 경계의 최댓점에서 바깥을 향하는 방향의 미분계수가 양수라고 적는다. 이 항목은 계수의 유계만 쓰고 미분계수가 있다고 가정하지 않는다. 같은 지수함수를 견주는 함수로 쓴다. 출처는 강한 최대 원리를 먼저 증명하고 같은 논법을 되풀이하며, 이 항목은 경계점의 보조정리에서 강한 최대 원리를 끌어낸다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절의 Lemma 1.15(Hopf Lemma), p.16"
    checked: original
    note: "출처의 진술은 0 이상인 경계값을 가진 양의 조화함수가 경계까지의 거리의 상수배 이상이라는 꼴이다. 반지름이 모든 경계점에서 같은 안쪽 공을 가정하고, 비교함수로 껍질에서 조화인 방사형 함수를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $L$은 [[maximum-principle-for-elliptic-operators|타원형 연산자의 최대 원리]]의 꼴
$$
\begin{aligned}
Lu &= \sum_{i,j=1}^na_{ij}\,\partial_i\partial_ju \\
&\quad + \sum_{i=1}^nb_i\,\partial_iu + cu
\end{aligned}
$$
의 연산자이고, 계수는 아래의 각 집합에서 유계이고 $a_{ij} = a_{ji}$이며 그 집합에서 고르게 타원형이다. 계수의 연속은 가정하지 않는다. $B(q, R)$는 [[open-ball|열린 공]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다.

1. (**경계점 보조정리**) $B = B(q, R)$이고 $\lVert p - q \rVert = R$이며 $\nu = (p - q)/R$라 하자. $u : B \cup \{p\} \to \mathbb{R}$가 연속이고 $B$에서 두 번 연속미분가능하며, $B$에서 $Lu \ge 0$이고 $B$의 모든 점 $x$에서 $u(x) < u(p)$라 하자. 또 다음 가운데 하나가 성립한다고 하자.
   - (가) $B$에서 $c = 0$이다.
   - (나) $B$에서 $c \le 0$이고 $u(p) \ge 0$이다.
   - (다) $u(p) = 0$이다. $c$의 부호는 가정하지 않는다.

   그러면 $\langle \eta, \nu \rangle > 0$인 모든 $\eta \in \mathbb{R}^n$에 대하여 $\kappa > 0$과 $t_0 > 0$이 있어, $0 < t \le t_0$인 모든 $t$에서 $p - t\eta \in B$이고
   $$
   u(p) - u(p - t\eta) \ge \kappa t
   $$
   이다. 따라서 $t \to 0$일 때 $\frac{1}{t}(u(p) - u(p - t\eta))$의 극한이 있으면 그것은 양수이다.
2. (**강한 최대 원리**) $\Omega \subseteq \mathbb{R}^n$이 연결 열린집합이고 유계가 아니어도 된다고 하자. $u : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 $\Omega$에서 $Lu \ge 0$이며, $x_0 \in \Omega$가 있어 $\Omega$의 모든 점 $x$에서 $u(x) \le u(x_0)$이라 하자. $c = 0$이거나, $c \le 0$이고 $u(x_0) \ge 0$이거나, $u(x_0) = 0$이면 $u$는 상수함수이다.
3. (**노이만 조건과 상수**) $\Omega$가 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $\nu$는 바깥쪽 단위법벡터이며 $\Omega$에서 $c = 0$이라 하자. $u : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\Omega$에서 두 번 연속미분가능하며 $Lu \ge 0$이고, 모든 $p \in \partial\Omega$에서 $t > 0$이 $0$으로 갈 때
   $$
   \frac{u(p) - u(p - t\nu(p))}{t} \to 0
   $$
   이면, $u$는 $\Omega$의 [[connected-component|연결 성분]] $V$마다 $\overline{V}$에서 상수이다.
4. (안쪽 공이 없으면 거짓이다) $n \ge 2$이고 $\Omega = \{x \in \mathbb{R}^n : x_1 > 0,\ x_2 > 0\}$, $u(x) = -x_1x_2$라 하자. $u$는 조화이고 $\Omega$에서 $u < 0 = u(0)$이지만, $-\eta \in \Omega$인 모든 $\eta$에서 $t > 0$이 $0$으로 갈 때 $\frac{1}{t}(u(0) - u(-t\eta)) \to 0$이다.

(3)에 의해, 경계까지 연속이고 안에서 두 번 연속미분가능하며 모든 경계점에서 (3)의 뜻으로 법선도함수를 갖는 함수들만 생각하면, $Lu = f$와 경계의 법선도함수의 값을 준 문제의 두 해의 차는 성분마다 상수이다. [[boundary-value-problems-for-the-laplacian|라플라시안의 경계값 문제]]의 (3)과 달리 그래디언트가 경계까지 연속이라고 가정하지 않는다.
:::

:::english
Let $n$ be a natural number. $L$ is an operator of the form $Lu = \sum_{i,j=1}^na_{ij}\partial_i\partial_ju + \sum_{i=1}^nb_i\partial_iu + cu$ of the entry on the maximum principle for elliptic operators; on each of the sets below its coefficients are bounded, $a_{ij} = a_{ji}$, and it is uniformly elliptic there. Continuity of the coefficients is not assumed. The ball $B(q, R)$, the inner product and connected open sets are those of the corresponding entries.

1. (**Boundary point lemma**) Let $B = B(q, R)$, $\lVert p - q \rVert = R$ and $\nu = (p - q)/R$. Let $u : B \cup \{p\} \to \mathbb{R}$ be continuous, and twice continuously differentiable in $B$, with $Lu \ge 0$ in $B$ and $u(x) < u(p)$ for all $x \in B$. Suppose moreover that one of the following holds.
   - (a) $c = 0$ in $B$.
   - (b) $c \le 0$ in $B$ and $u(p) \ge 0$.
   - (c) $u(p) = 0$; no sign of $c$ is assumed.

   Then for every $\eta \in \mathbb{R}^n$ with $\langle \eta, \nu \rangle > 0$ there are $\kappa > 0$ and $t_0 > 0$ such that $p - t\eta \in B$ and $u(p) - u(p - t\eta) \ge \kappa t$ for all $t$ with $0 < t \le t_0$. Hence, if $\frac{1}{t}(u(p) - u(p - t\eta))$ has a limit as $t \to 0$, the limit is positive.
2. (**Strong maximum principle**) Let $\Omega \subseteq \mathbb{R}^n$ be a connected open set, not necessarily bounded. Let $u : \Omega \to \mathbb{R}$ be twice continuously differentiable with $Lu \ge 0$ in $\Omega$, and suppose that there is $x_0 \in \Omega$ with $u(x) \le u(x_0)$ for all $x \in \Omega$. If $c = 0$, or $c \le 0$ and $u(x_0) \ge 0$, or $u(x_0) = 0$, then $u$ is constant.
3. (**Neumann condition and constants**) Let $\Omega$ be a bounded open set with smooth boundary, $\nu$ its outward unit normal, and $c = 0$ in $\Omega$. Let $u : \overline{\Omega} \to \mathbb{R}$ be continuous, and twice continuously differentiable in $\Omega$, with $Lu \ge 0$. If $\frac{u(p) - u(p - t\nu(p))}{t} \to 0$ as $t > 0$ tends to $0$ for every $p \in \partial\Omega$, then for each connected component $V$ of $\Omega$, $u$ is constant on $\overline{V}$.
4. (It fails without an interior ball) Let $n \ge 2$, $\Omega = \{x \in \mathbb{R}^n : x_1 > 0,\ x_2 > 0\}$ and $u(x) = -x_1x_2$. Then $u$ is harmonic and $u < 0 = u(0)$ in $\Omega$, but for every $\eta$ with $-\eta \in \Omega$ we have $\frac{1}{t}(u(0) - u(-t\eta)) \to 0$ as $t > 0$ tends to $0$.

By (3), if we consider only functions that are continuous up to the boundary, twice continuously differentiable inside, and have a normal derivative in the sense of (3) at every boundary point, then two solutions of the problem prescribing $Lu = f$ and the values of the normal derivative on the boundary differ by a constant on each component. Unlike statement (3) of the entry on boundary value problems for the Laplacian, the gradient is not assumed continuous up to the boundary.
:::

## 직관

온도가 상수가 아닌 방에서 가장 뜨거운 점이 벽에 있다고 합시다. 그 점에서 벽을 따라 안으로 한 걸음 들어가면 온도가 내려갑니다. 얼마나 빨리 내려갈까요? 함수 $-x^2$처럼 처음에는 거의 변하지 않다가 천천히 내려갈 수도 있어 보입니다. 이 보조정리는 정상 상태의 온도라면 그럴 수 없다고 말합니다. 들어간 거리에 비례해 바로 내려갑니다. 물리로 말하면, 가장 뜨거운 벽의 점으로는 열이 정말로 들어오고 있습니다.

그래서 온도가 상수가 아니라면, 모두 단열된 매끄러운 벽에는 가장 뜨거운 점이 있을 수 없습니다. 강한 최대 원리에 의해 안에도 있을 수 없으니, 단열된 방의 온도는 상수입니다. 이것이 (3)입니다.

왜 벽에 공이 닿아야 할까요? 방의 구석에서는 양쪽 벽이 모두 가까워서 온도가 벽의 값에 더 단단히 묶입니다. 구석에서 멀어지는 거리를 $t$라 하면 변화가 $t$가 아니라 $t^2$의 크기일 수 있고, (4)가 그 예입니다.

## 증명

:::idea
공에서 가운데의 작은 공을 뺀 껍질을 생각합니다. 바깥 구면에서 $0$이고 안쪽으로 갈수록 거리에 비례해 커지며 $L$의 값이 $0$ 이상인 함수 $h$를 만들고, $u - u(p)$에 $h$의 작은 배수를 더해도 껍질에서 $0$ 이하임을 최대 원리로 보입니다.
:::

:::hint
$h(x) = e^{-a\lVert x - q \rVert^2} - e^{-aR^2}$의 라플라시안은 무엇입니까? $a$를 크게 하면 껍질에서 어떤 부호가 됩니까?
:::

:::hint
(2)에서는 $u$가 최댓값보다 작은 점을 중심으로, 최댓값을 가지는 점에 처음 닿을 때까지 공을 키워 보십시오. 닿은 점에서 $\operatorname{grad}u$는 얼마입니까?
:::

:::proof
**(1). 공을 줄이기.** $u$는 $\partial B$의 점 가운데 $p$에서만 정해져 있다. 중심이 $\frac{1}{2}(p + q)$이고 반지름이 $\frac{R}{2}$인 닫힌 공은 $p$를 뺀 나머지가 $B$에 들고, $p$에서 바깥을 향하는 단위벡터는 같은 $\nu$이다. 이 공의 중심과 반지름을 다시 $q$, $R$로 쓴다. 이제 $u$는 $C(q, R)$에서 연속이고 $p$가 아닌 모든 점에서 $u < u(p)$이다.

**영차 항의 부호.** $z = u - u(p)$라 하면 $C(q, R) - \{p\}$에서 $z < 0$이고 $z(p) = 0$이다. $c' = \min\{c, 0\}$으로 두고 $L$의 $c$를 $c'$으로 바꾼 연산자를 $L'$이라 하자. (가)이면 $L'z = Lu \ge 0$이다. (나)이면 $L'z = Lu - cu(p) \ge 0$이다. (다)이면 $z = u \le 0$이므로 $L'z = Lu - c^+u \ge 0$이다. 어느 경우에나 $B$에서 $L'z \ge 0$이고 $c' \le 0$이다.

**비교함수.** $L'$의 타원성의 상수를 $\lambda$라 하고 $|a_{ii}| \le \Lambda$, $\lVert (b_1, \dots, b_n) \rVert \le b_0$, $|c'| \le c_0$이라 하자. $a > 0$에 대하여
$$
h(x) = e^{-a\lVert x - q \rVert^2} - e^{-aR^2}
$$
로 두고 껍질 $A = \{x : \frac{R}{2} < \lVert x - q \rVert < R\}$에서 계산한다. $y = x - q$로 쓰면 $\partial_ih = -2ay_ie^{-a\lVert y \rVert^2}$이고 $\partial_i\partial_jh = (4a^2y_iy_j - 2a\delta_{ij})e^{-a\lVert y \rVert^2}$이며($\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$) $A$에서 $0 \le h \le e^{-a\lVert y \rVert^2}$이므로
$$
\begin{aligned}
&e^{a\lVert y \rVert^2}L'h \\
&\ \ge 4a^2\lambda\lVert y \rVert^2 \\
&\qquad - 2a(n\Lambda + b_0\lVert y \rVert) - c_0 \\
&\ \ge a^2\lambda R^2 - 2a(n\Lambda + b_0R) - c_0
\end{aligned}
$$
이다. $a$를 크게 잡아 오른쪽이 $0$ 이상이게 한다. $L' = \operatorname{lap}$이면 $a > 2n/R^2$이면 된다.

**비교.** 콤팩트 집합 $\{\lVert x - q \rVert = \frac{R}{2}\}$에서 $z$의 최댓값은 음수이므로 $\varepsilon > 0$을 작게 잡아 이 구면에서 $z + \varepsilon h \le 0$이게 한다. 바깥 구면에서는 $h = 0$이고 $z \le 0$이다. $A$에서 $L'(z + \varepsilon h) \ge 0$이고 $c' \le 0$이므로 타원형 연산자의 최대 원리의 (1)에 의해 $A$에서 $z + \varepsilon h \le 0$이다.

**기울기.** $\langle \eta, \nu \rangle = \theta > 0$이고 $x = p - t\eta$라 하자. $p - q = R\nu$이므로
$$
\begin{aligned}
&R^2 - \lVert x - q \rVert^2 \\
&\quad = 2tR\theta - t^2\lVert \eta \rVert^2
\end{aligned}
$$
이다. $t > 0$이 충분히 작으면 이 값은 $tR\theta$ 이상이고 $x \in A$이다. $s \ge 0$에서 $e^s - 1 \ge s$이므로
$$
\begin{aligned}
&u(p) - u(x) = -z(x) \ge \varepsilon h(x) \\
&\ = \varepsilon e^{-aR^2}\bigl(e^{a(R^2 - \lVert x - q \rVert^2)} - 1\bigr) \\
&\ \ge \varepsilon e^{-aR^2}aR\theta\,t
\end{aligned}
$$
이다. $\kappa = \varepsilon aR\theta e^{-aR^2}$으로 둔다.

**(2).** $M = u(x_0)$이고 $F = \{x \in \Omega : u(x) = M\}$이라 하자. $F$는 공집합이 아니고 $\Omega$에서 닫혀 있다. $F \ne \Omega$라 하자. $\Omega$가 연결이므로 [[connected-space|연결공간]]의 (1)에 의해 $F$는 열린집합이 아니고, $F$의 점 $q_0$으로서 그것을 중심으로 하는 모든 공이 $\Omega - F$와 만나는 것이 있다. $B(q_0, 2s) \subseteq \Omega$인 $s > 0$과 $q \in B(q_0, s) - F$를 잡는다. $C(q, \lVert q - q_0 \rVert) \subseteq B(q_0, 2s)$이므로 $F \cap C(q, \lVert q - q_0 \rVert)$는 $q_0$을 원소로 갖는 콤팩트 집합이고, $q$에서 가장 가까운 점 $p$를 가진다. $R = \lVert p - q \rVert > 0$이라 하면 $B(q, R) \subseteq \Omega - F$이다. 곧 이 공에서 $u < M = u(p)$이다. 가정에 의해 (1)의 (가), (나), (다) 가운데 하나가 성립하므로 작은 $t > 0$에서 $u(p) - u(p - t\nu) \ge \kappa t$이다. 그런데 $p$는 $\Omega$의 점이고 $u$는 거기서 최댓값을 가지므로 $\operatorname{grad}u(p) = 0$이고 $\frac{1}{t}(u(p) - u(p - t\nu)) \to 0$이다. 모순이다.

**(3).** $V$가 $\Omega$의 연결 성분이면 경계가 매끄러운 유계 열린집합의 (6)에 의해 $V$의 경계도 매끄럽고 $\partial V \subseteq \partial\Omega$이며 $V$의 바깥쪽 단위법벡터는 $\nu$와 같다. $\overline{V}$에서 $u$의 최댓값을 가지는 점 $p$를 잡는다. $V$의 점에서도 최댓값을 가지면 (2)에 의해 $u$는 $V$에서 상수이고, 연속이므로 $\overline{V}$에서도 그렇다. 아니면 $p \in \partial V$이고 $V$에서 $u < u(p)$이다. 경계가 매끄러운 유계 열린집합의 (4)에 의해 $B(p - R\nu(p), R) \subseteq V$인 $R > 0$이 있으므로 (1)을 $\eta = \nu(p)$로 쓰면 작은 $t > 0$에서 $\frac{1}{t}(u(p) - u(p - t\nu(p))) \ge \kappa$이다. 이것은 극한이 $0$이라는 가정과 어긋난다.

**(4).** $\partial_1\partial_1u = \partial_2\partial_2u = 0$이므로 조화이다. $-\eta \in \Omega$이면 $\eta_1, \eta_2 < 0$이고 $u(-t\eta) = -t^2\eta_1\eta_2$이므로 비는 $t\eta_1\eta_2 \to 0$이다.
:::

## 예시와 반례

:::example[조화함수에서 기울기의 크기]
$L = \operatorname{lap}$이면 [[harnack-inequality-in-rn|ℝⁿ 의 하르나크 부등식]]으로 $\kappa$를 구체적으로 적을 수 있습니다. $u$가 (1)의 조화함수이면 $u(p) - u$는 $B(q, R)$에서 $0$ 이상인 조화함수이므로, $x = p - t\nu$에서 $\lVert x - q \rVert = R - t$이고
$$
\begin{aligned}
&u(p) - u(p - t\nu) \\
&\ \ge \frac{R^{n-2}\,t}{(2R - t)^{n-1}}\bigl(u(p) - u(q)\bigr) \\
&\ \ge \frac{u(p) - u(q)}{2^{n-1}R}\,t
\end{aligned}
$$
입니다($0 < t < R$). 삼차원의 단위 공에서 벽의 최고 온도가 중심보다 $8$도 높으면, 그 벽의 점에서 안으로 들어가는 기울기는 적어도 $2$입니다.
:::

:::example[가장 차가운 점]
$u$가 경계점 $p$에서 공의 나머지 점보다 작으면 $-u$에 (1)을 씁니다. 예를 들어 공에서 양수인 조화함수가 경계점 $p$에서 $0$이고 $p$까지 연속이면, $p$에서 안으로 들어갈 때 값이 거리에 비례하는 크기 이상으로 커집니다.
:::

:::counterexample[구석에서는 변화가 제곱의 크기이다]
(4)에서 $n = 2$이고 $\eta = (-1, -1)$이면 $u(t, t) = -t^2$입니다. 원점에 안쪽에서 닿는 공이 있으려면 공의 경계가 원점을 지나고 공이 사분면에 들어야 하는데, 사분면의 안쪽에 중심을 둔 그런 공은 두 축 가운데 하나를 넘습니다.
:::

:::counterexample[음의 최댓값과 음의 영차 항]
구간 $(-1, 1)$에서 $u(x) = -\cosh x$는 $u'' - u = 0$이고 안쪽의 $0$에서 최댓값 $-1$을 가지지만 상수가 아닙니다. (2)에서 $c \le 0$일 때 최댓값이 $0$ 이상이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[조화함수에서 (2)는 평균값 성질로도 바로 나옵니다. (1)과 (2)를 이렇게 증명하는 까닭은 무엇입니까?]
계수가 점마다 다른 연산자에는 평균값 성질이 없습니다. 이 증명은 타원형 연산자의 최대 원리와 비교함수 하나만 쓰므로 계수가 유계이고 고르게 타원형이기만 하면 됩니다.
:::

:::check[(3)에서 연결 성분마다 다른 상수일 수 있습니까?]
그렇습니다. 서로 떨어진 두 공의 합집합에서 한 공에서는 $0$, 다른 공에서는 $1$인 함수는 모든 가정을 만족합니다.
:::
