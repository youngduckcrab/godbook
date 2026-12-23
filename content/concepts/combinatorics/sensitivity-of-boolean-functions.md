---
title: 불 함수의 감도와 차수
title_en: Sensitivity and Degree of Boolean Functions
aliases: [불 함수의 감도, 불 함수의 차수, 감도 정리, sensitivity of a Boolean function, degree of a Boolean function, sensitivity theorem]
kind: theorem
field: combinatorics
msc: ["05C50", "68Q17", "06E30"]
level: undergrad
summary: 0 과 1 로 이루어진 길이 n 인 열마다 0 이나 1 을 주는 함수를 다항식으로 적을 때 필요한 차수와, 한 자리만 바꾸어 값을 바꿀 수 있는 자리의 수를 견준다. 계수를 부분집합에 대한 합으로 적어 차수를 정의하고, 차수가 감도의 제곱 이하라는 것을 황의 정리에서 끌어낸다.
requires: [set-operations, subset, function, finite-set, number-of-elements-is-unique, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, square-root-exists, power-of-a-real-number, sum-over-a-finite-set, graph, subgraph, bounds-for-chromatic-number, hypercube-graph, signed-hypercube-and-huang-theorem]
proof: full
sources:
  - ref: huang-sensitivity-conjecture
    loc: "1절 Introduction, 감도의 정의와 Conjecture 1.2, p.2, 차수의 정의와 Theorem 1.3, Theorem 1.4, Theorem 1.5, p.3"
    checked: original
    note: "감도의 정의는 같다. 출처는 불 함수의 차수를 그 함수를 나타내는 하나뿐인 다중선형 실다항식의 차수로 정하고, 이 항목은 계수의 식으로 정한 뒤 (1)과 (2)에서 그것과 같은 수임을 증명한다. Theorem 1.4 가 (3)이다. 출처는 고츠먼과 리니알의 동치(Theorem 1.3)를 인용해 황의 정리에서 끌어내고, 이 항목은 그 가운데 필요한 방향을 직접 증명한다. Theorem 1.4 뒤의 문장은 AND-of-ORs 함수에서 등호라고 하고, 예시 '등호가 되는 함수'가 변수 네 개인 경우이다. 역사와 맥락의 감도 추측은 Conjecture 1.2 이고, 그것이 풀렸다는 것은 Theorem 1.5 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\{0, 1\}^n$, $x^{(i)}$, $n$차원 초입방체 $\mathsf{Cu}_n$은 [[hypercube-graph|초입방체 그래프]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $n$이 자연수이고 $N = \{1, \dots, n\}$이라 하자. 함수 $g : \{0, 1\}^n \to \{0, 1\}$을 **불 함수**(Boolean function)라 한다.

**계수.** $T \subseteq N$일 때, $i \in T$이면 $i$번째 항이 $1$이고 아니면 $0$인 열을 $u_T \in \{0, 1\}^n$로 쓴다. 모든 $x \in \{0, 1\}^n$은 꼭 하나의 $T$에서 $x = u_T$이다. 모든 $i \in T$에서 $x_i = 1$이면 $w_T(x) = 1$, 아니면 $w_T(x) = 0$으로 정한 함수를 $w_T$라 하자. $w_T(x)$는 $i \in T$인 $x_i$를 모두 곱한 것이고 $w_\emptyset$은 늘 $1$이다. 함수 $g : \{0, 1\}^n \to \mathbb{R}$와 $T \subseteq N$에 대하여
$$
c_g(T) = \sum_{U \subseteq T} (-1)^{|T - U|}\, g(u_U)
$$
로 둔다.

**차수.** $g : \{0, 1\}^n \to \mathbb{R}$에 대하여 $c_g(T) \ne 0$인 $T \subseteq N$의 원소의 개수 $|T|$ 가운데 가장 큰 것을 $g$의 **차수**(degree)라 하고 $\deg g$로 쓴다. $c_g(T) \ne 0$인 $T$가 없으면 $\deg g = 0$으로 정한다.

**감도.** $g : \{0, 1\}^n \to \mathbb{R}$이고 $x \in \{0, 1\}^n$일 때, $g(x^{(i)}) \ne g(x)$인 $i \in N$의 개수를 $x$에서의 $g$의 감도라 하고 $\operatorname{sens}_x(g)$로 쓴다. $x$를 바꾸며 얻는 이 수들 가운데 가장 큰 것을 $g$의 **감도**(sensitivity)라 하고 $\operatorname{sens}(g)$로 쓴다.

다음이 성립한다. (1)과 (2)에서 $g : \{0, 1\}^n \to \mathbb{R}$는 아무 함수이다.

1. (계수로 적기) 모든 $x \in \{0, 1\}^n$에서
   $$
   g(x) = \sum_{T \subseteq N} c_g(T)\, w_T(x)
   $$
   이다. $T$마다 실수 $b(T)$가 있어 모든 $x$에서 $g(x) = \sum_{T \subseteq N} b(T) w_T(x)$이면, 모든 $T$에서 $b(T) = c_g(T)$이다.
2. (다항식의 차수와 같다) $m \ge 1$이고 $q_1, \dots, q_m$이 실수이며, $1 \le l \le m$마다 $0$ 이상인 정수 $r_{l,1}, \dots, r_{l,n}$이 있어 모든 $x \in \{0, 1\}^n$에서
   $$
   g(x) = \sum_{l=1}^{m} q_l\, x_1^{r_{l,1}} \cdots x_n^{r_{l,n}}
   $$
   이라 하자. 여기서 $0^0 = 1$이다. $g$가 영함수가 아니면 $q_l \ne 0$이고 $r_{l,1} + \cdots + r_{l,n} \ge \deg g$인 $l$이 있다. 따라서 (1)과 함께, 영함수가 아닌 $g$에서 $\deg g$는 $g$를 이렇게 적을 때 $q_l \ne 0$인 항의 지수의 합의 최댓값으로 나올 수 있는 가장 작은 수이다.
3. (**감도와 차수**) $g$가 불 함수이면
   $$
   \deg g \le \operatorname{sens}(g)^2
   $$
   이다. 곧 $\operatorname{sens}(g) \ge \sqrt{\deg g}$이다.
4. (상수함수) $g$가 불 함수이면, $\deg g = 0$인 것과 $\operatorname{sens}(g) = 0$인 것은 각각 정확히 $g$가 상수함수일 때이다.
:::

:::english
The set $\{0, 1\}^n$, the points $x^{(i)}$ and the $n$-dimensional hypercube $\mathsf{Cu}_n$ are those of "The Hypercube Graph", and sums over finite sets are those of "Sum over a Finite Set". Let $n$ be a positive integer and $N = \{1, \dots, n\}$. A function $g : \{0, 1\}^n \to \{0, 1\}$ is called a Boolean function.

(Coefficients) For $T \subseteq N$ let $u_T \in \{0, 1\}^n$ be the sequence whose $i$th term is $1$ if $i \in T$ and $0$ otherwise. Every $x \in \{0, 1\}^n$ equals $u_T$ for exactly one $T$. Let $w_T$ be the function with $w_T(x) = 1$ if $x_i = 1$ for all $i \in T$ and $w_T(x) = 0$ otherwise. Thus $w_T(x)$ is the product of the $x_i$ with $i \in T$, and $w_\emptyset$ is always $1$. For $g : \{0, 1\}^n \to \mathbb{R}$ and $T \subseteq N$ put $c_g(T) = \sum_{U \subseteq T} (-1)^{|T - U|}\, g(u_U)$.

(Degree) For $g : \{0, 1\}^n \to \mathbb{R}$, the degree $\deg g$ is the largest $|T|$ among the $T \subseteq N$ with $c_g(T) \ne 0$. If there is no such $T$, put $\deg g = 0$.

(Sensitivity) For $g : \{0, 1\}^n \to \mathbb{R}$ and $x \in \{0, 1\}^n$, the sensitivity $\operatorname{sens}_x(g)$ of $g$ at $x$ is the number of $i \in N$ with $g(x^{(i)}) \ne g(x)$. The largest of these numbers as $x$ varies is the sensitivity $\operatorname{sens}(g)$ of $g$.

The following hold. In (1) and (2), $g : \{0, 1\}^n \to \mathbb{R}$ is an arbitrary function.

1. (Expansion by coefficients) $g(x) = \sum_{T \subseteq N} c_g(T)\, w_T(x)$ for all $x \in \{0, 1\}^n$. If real numbers $b(T)$ satisfy $g(x) = \sum_{T \subseteq N} b(T) w_T(x)$ for all $x$, then $b(T) = c_g(T)$ for all $T$.
2. (It is the degree of a polynomial) Let $m \ge 1$, let $q_1, \dots, q_m$ be real numbers, and for each $1 \le l \le m$ let $r_{l,1}, \dots, r_{l,n}$ be nonnegative integers such that $g(x) = \sum_{l=1}^{m} q_l\, x_1^{r_{l,1}} \cdots x_n^{r_{l,n}}$ for all $x \in \{0, 1\}^n$, where $0^0 = 1$. If $g$ is not the zero function, then there is an $l$ with $q_l \ne 0$ and $r_{l,1} + \cdots + r_{l,n} \ge \deg g$. Hence, together with (1), for $g$ not the zero function $\deg g$ is the smallest number that can occur as the maximum of the exponent sums of the terms with $q_l \ne 0$ in such an expression of $g$.
3. (Sensitivity and degree) If $g$ is a Boolean function, then $\deg g \le \operatorname{sens}(g)^2$. That is, $\operatorname{sens}(g) \ge \sqrt{\deg g}$.
4. (Constant functions) For a Boolean function $g$, each of $\deg g = 0$ and $\operatorname{sens}(g) = 0$ holds if and only if $g$ is constant.
:::

## 직관

스위치 $n$개로 켜고 끄는 전등을 생각합시다. 스위치의 상태마다 전등이 켜지는지가 정해져 있으면 그것이 불 함수입니다. 어떤 상태에서 스위치 하나만 건드려 전등을 바꿀 수 있는 스위치의 수가 그 상태에서의 감도이고, 가장 예민한 상태에서의 수가 감도입니다. 한편 같은 함수를 $x_1, \dots, x_n$의 다항식으로 적을 수도 있습니다. $0$과 $1$에서는 $x_i^2 = x_i$라 거듭제곱은 필요 없고, 서로 다른 변수를 몇 개까지 곱해야 하는지가 차수입니다.

(3)은 한 자리씩 건드려서는 둔해 보이는 함수가 다항식으로도 복잡하지 않다는 것입니다. 차수가 $d$이면 어떤 자리 $d$개에 대하여, 그 자리들만 움직이는 $2^d$개의 점에서 $g$의 값에 "$1$의 개수가 짝수이면 더하고 홀수이면 뺀" 합이 $0$이 아닙니다. $1$의 개수의 짝홀이 바뀔 때마다 $g$의 값을 뒤집어 읽으면, 이것은 뒤집은 함수의 값 $1$과 $0$이 정확히 절반씩은 아니라는 말입니다. 그러면 둘 가운데 한쪽이 절반보다 많고, 황의 정리에 의해 그쪽에 같은 편 이웃을 $\sqrt{d}$개 이상 갖는 점이 있습니다. 뒤집어 읽어서 같은 편인 이웃이란 원래의 $g$로는 값이 다른 이웃입니다.

$g$의 값이 $0$과 $1$ 둘뿐이라는 가정이 마지막 말에 쓰입니다. (1)과 (2)는 아무 실숫값 함수에서도 됩니다.

## 증명

:::idea
(1)은 부분집합의 부호를 붙인 합이 공집합이 아니면 $0$이라는 것이다. (2)는 $0$과 $1$에서 거듭제곱이 사라지므로 항마다 어떤 $w_T$와 같다는 것과 (1)의 유일성이다. (3)은 $c_g(T) \ne 0$인 가장 큰 $T$의 자리만 남긴 초입방체에서 두 집합으로 나누어 황의 정리를 쓴다.
:::

:::hint
(3)에서 $|T| = d = \deg g$이고 $c_g(T) \ne 0$이라 하십시오. $T$의 자리만 움직이는 점을 $\{0, 1\}^d$의 점으로 보면 $c_g(T) \ne 0$은 무엇을 말합니까?
:::

:::hint
$1$의 개수가 짝수이고 값이 $1$인 점과, $1$의 개수가 홀수이고 값이 $0$인 점을 모은 집합의 원소의 개수를 세어 보십시오.
:::

:::proof
**(1).** 먼저 $K$가 공집합이 아닌 유한집합이면 $\sum_{J \subseteq K} (-1)^{|J|} = 0$이다. $k \in K$를 하나 잡고, $k \in J$이면 $J$에서 $k$를 빼고 $k \notin J$이면 $k$를 넣는 것은 $K$의 부분집합 전체의 집합에서 자신으로의 전단사이며 $|J|$의 짝홀을 바꾼다. 따라서 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)에 의해 이 합은 자신에 $-1$을 곱한 것과 같다. $K = \emptyset$이면 합은 $1$이다.

$W \subseteq N$이라 하자. $w_T(u_W) = 1$인 것은 정확히 $T \subseteq W$일 때이므로
$$
\begin{aligned}
&\sum_{T \subseteq N} c_g(T)\, w_T(u_W) \\
&= \sum_{T \subseteq W} \sum_{U \subseteq T} (-1)^{|T - U|} g(u_U) \\
&= \sum_{U \subseteq W} g(u_U) \sum_{J \subseteq W - U} (-1)^{|J|}
\end{aligned}
$$
이다. 마지막 줄은 $U \subseteq T \subseteq W$인 $T$를 $J = T - U$로 바꾸어 적은 것이다. 안쪽의 합은 $U = W$일 때만 $1$이고 아니면 $0$이므로 전체는 $g(u_W)$이다.

$b$가 뒷말의 조건을 만족한다고 하고 $r(T) = b(T) - c_g(T)$라 하자. 모든 $W \subseteq N$에서 $\sum_{T \subseteq W} r(T) = 0$이다. $r(T) \ne 0$인 $T$가 있으면 그 가운데 원소가 가장 적은 것을 $W$라 하자. $W$와 다른 $T \subseteq W$는 원소가 더 적어 $r(T) = 0$이므로 $0 = \sum_{T \subseteq W} r(T) = r(W) \ne 0$이 되어 모순이다.

**(2).** $l$마다 $T_l = \{i \in N : r_{l,i} \ge 1\}$이라 하자. $0$과 $1$의 양의 거듭제곱은 자신과 같고 $r_{l,i} = 0$인 인수는 $1$이므로, $x \in \{0, 1\}^n$에서 $x_1^{r_{l,1}} \cdots x_n^{r_{l,n}} = w_{T_l}(x)$이다. $T \subseteq N$마다 $T_l = T$인 $l$에 대하여 $q_l$을 더한 것을 $b(T)$라 하면(그런 $l$이 없으면 $0$) 모든 $x$에서 $g(x) = \sum_{T \subseteq N} b(T) w_T(x)$이고, (1)에 의해 $b(T) = c_g(T)$이다. $g$가 영함수가 아니면 (1)에 의해 $c_g(T) \ne 0$인 $T$가 있으므로 $|T| = \deg g$이고 $c_g(T) \ne 0$인 $T$가 있다. $b(T) \ne 0$이므로 $T_l = T$이고 $q_l \ne 0$인 $l$이 있고, $r_{l,1} + \cdots + r_{l,n} \ge |T_l| = \deg g$이다. (1)의 등식에서 $c_g(T) \ne 0$인 항만 적은 것은 지수가 $0$과 $1$뿐이고 지수의 합의 최댓값이 $\deg g$인 표현이다.

**(3).** $d = \deg g$라 하자. $d = 0$이면 분명하다. $d \ge 1$이라 하고 $|T| = d$, $c_g(T) \ne 0$인 $T$를 잡아 그 원소를 작은 것부터 $t_1 < \cdots < t_d$라 하자. $z \in \{0, 1\}^d$에 대하여 $1 \le j \le d$이면 $t_j$번째 항이 $z_j$이고 다른 항이 모두 $0$인 $\{0, 1\}^n$의 점을 $\rho(z)$라 하고 $h = g \circ \rho$라 하자. $\rho(z^{(j)}) = \rho(z)^{(t_j)}$이므로 모든 $z$에서 $\operatorname{sens}_z(h) \le \operatorname{sens}_{\rho(z)}(g) \le \operatorname{sens}(g)$이다.

$|z| = z_1 + \cdots + z_d$로 쓰자. $z$에 $\{t_j : z_j = 1\}$을 대응시키는 것은 $\{0, 1\}^d$에서 $T$의 부분집합 전체의 집합으로의 전단사이고, 그 집합을 $U$라 하면 $\rho(z) = u_U$, $|z| = |U|$이다. 따라서
$$
c_g(T) = (-1)^d \sum_{z \in \{0, 1\}^d} (-1)^{|z|}\, h(z)
$$
이고, 오른쪽의 합은 $0$이 아니다. 다음 두 집합을 생각하자.

- $P$는 $|z|$가 짝수이고 $h(z) = 1$이거나, $|z|$가 홀수이고 $h(z) = 0$인 $z \in \{0, 1\}^d$ 전체의 집합이다.
- $Q = \{0, 1\}^d - P$이다.

$|z|$가 짝수이고 $h(z) = 1$인 $z$의 개수를 $p_0$, 홀수이고 $h(z) = 1$인 $z$의 개수를 $p_1$이라 하자. [[hypercube-graph|초입방체 그래프]]의 (3)에 의해 $|z|$가 홀수인 $z$는 $2^{d-1}$개이므로 $|P| = p_0 + (2^{d-1} - p_1)$이다. 그런데 $p_0 - p_1 = \sum_{z} (-1)^{|z|} h(z) \ne 0$이므로 $|P| \ne 2^{d-1}$이다. $|P| + |Q| = 2^d$이므로 $P$와 $Q$ 가운데 하나는 원소가 $2^{d-1} + 1$개 이상이다. 그것을 $S$라 하자.

[[signed-hypercube-and-huang-theorem|부호 붙인 초입방체와 황의 정리]]의 (4)에 의해 $S$에 속하는 이웃을 $\sqrt{d}$개 이상 갖는 $z \in S$가 있다. $z^{(j)} \in S$라 하자. $z$와 $z^{(j)}$는 둘 다 $P$에 속하거나 둘 다 $Q$에 속하고, $|z|$와 $|z^{(j)}|$의 짝홀은 다르다. $P$의 정의에 의해 $P$의 점에서 $h$의 값은 $|z|$가 짝수이면 $1$, 홀수이면 $0$이고, $h$의 값은 $0$과 $1$뿐이므로 $Q$의 점에서는 그 반대이다. 어느 쪽이든 $h(z^{(j)}) \ne h(z)$이다. 따라서 $\sqrt{d} \le \operatorname{sens}_z(h) \le \operatorname{sens}(g)$이다.

**(4).** $g$가 상수함수이면 감도는 $0$이고, (3)에 의해 $\deg g \le 0$이다. $\operatorname{sens}(g) = 0$이면 (3)에 의해 $\deg g = 0$이다. $\deg g = 0$이면 (1)에 의해 모든 $x$에서 $g(x) = c_g(\emptyset)$이므로 $g$는 상수함수이다.
:::

## 예시와 반례

:::example[모두 1일 때만 1인 함수]
모든 $x_i$가 $1$일 때만 값이 $1$인 함수는 $w_N$ 자신이므로 차수가 $n$입니다. $u_N$에서는 어느 자리를 바꾸어도 값이 바뀌므로 감도도 $n$입니다. $n \ge 2$이면 모든 항이 $0$인 점에서의 감도는 $0$입니다. 감도는 가장 예민한 점에서 재는 수입니다.
:::

:::example[등호가 되는 함수]
$n = 4$이고 $x_1$, $x_2$ 가운데 $1$이 있고 $x_3$, $x_4$ 가운데도 $1$이 있을 때만 값이 $1$인 함수를 $g$라 합시다.
$$
\begin{aligned}
g(x) = {}&(x_1 + x_2 - x_1 x_2) \\
&\cdot (x_3 + x_4 - x_3 x_4)
\end{aligned}
$$
이므로 $c_g(\{1, 2, 3, 4\}) = 1$이고 차수는 $4$입니다. $g(x) = 1$이면 두 쌍 가운데 하나를 모두 $0$으로 만들어야 값이 바뀌므로, 값을 바꾸는 자리는 $1$이 꼭 하나인 쌍의 그 자리뿐이라 많아야 $2$개입니다. $g(x) = 0$이면 두 쌍이 모두 $0$인 점에서는 한 자리로 값을 바꿀 수 없고, 한 쌍만 $0$이면 그 쌍의 두 자리입니다. 그래서 감도는 $2$이고 $4 = 2^2$으로 (3)이 등호입니다.
:::

:::counterexample[감도가 차수보다 큰 함수]
$n = 3$이고 세 항이 모두 같으면 $0$, 아니면 $1$인 함수는
$$
\begin{aligned}
&x_1 + x_2 + x_3 \\
&\quad - x_1 x_2 - x_2 x_3 - x_3 x_1
\end{aligned}
$$
이므로 차수가 $2$입니다. 그런데 $(0, 0, 0)$에서는 어느 자리를 바꾸어도 값이 $1$이 되어 감도가 $3$입니다. (3)은 차수를 감도로 누를 뿐, 감도가 차수 이하라는 말은 아닙니다.
:::

:::counterexample[차수가 줄어드는 적기]
$n = 2$에서 $x_1^3 x_2 - x_1 x_2 + x_1$은 지수의 합이 $4$인 항을 갖지만, $0$과 $1$에서의 값은 $x_1$과 같습니다. 함수로서의 차수는 $1$입니다. 다항식 하나를 적어 놓고 그 항만 보아서는 $\deg g$를 알 수 없고, 거듭제곱을 없애고 같은 항을 모은 뒤에 읽어야 합니다.
:::

## 역사와 맥락

황의 논문에 따르면 고츠먼과 리니알은 1992년에 (3)과 같은 꼴의 부등식이 초입방체에서 절반보다 많은 점을 고르는 문제와 동치라는 것을 보였습니다. 황의 정리가 그 문제를 풀면서 (3)이 나왔고, 이미 알려져 있던 다른 부등식들과 이어져 감도 추측이라 불리던 물음이 풀렸습니다. 그 추측에 나오는 다른 수는 여기서 정의하지 않습니다.

## 확인 질문

:::check[$1$의 개수가 홀수일 때만 값이 $1$인 함수의 감도와 차수는 얼마인가?]
한 자리를 바꾸면 늘 짝홀이 바뀌므로 감도는 모든 점에서 $n$입니다. 차수도 $n$입니다. $c_g(N) = \sum_{U \subseteq N} (-1)^{|N - U|} g(u_U)$에서 $0$이 아닌 항은 $|U|$가 홀수인 것뿐이고 부호가 모두 같습니다. 그런 $U$가 $2^{n-1}$개이므로 $c_g(N) = (-1)^{n-1} 2^{n-1} \ne 0$입니다.
:::

:::check[변수가 열 개이고 감도가 $3$인 불 함수의 차수가 $10$일 수 있는가?]
없습니다. (3)에 의해 차수는 $3^2 = 9$ 이하입니다. (1)과 함께 보면, 이런 함수는 서로 다른 변수를 많아야 아홉 개까지 곱한 항만으로 적을 수 있습니다.
:::
