---
title: 리–양 원 정리
title_en: The Lee–Yang Circle Theorem
aliases: [리–양 정리, Lee–Yang theorem, Lee–Yang circle theorem]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "30C15"]
level: undergrad
summary: 상호작용이 모두 0 이상인 유한 그래프 위의 이징 모형의 분배함수를 외부장의 지수함수를 변수로 하는 다항식으로 쓰면, 그 복소수 근의 절댓값은 모두 1이다. 따라서 외부장을 복소수로 넓혀도 실수부가 0이 아니면 분배함수는 0이 되지 않는다. 변수가 꼭짓점마다 다른 꼴을 변의 개수에 대한 귀납법과 아사노 축약으로 증명한다.
requires: [set, function, finite-set, mathematical-induction, graph, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, complex-polynomial-function, growth-of-complex-polynomial, fundamental-theorem-of-algebra, complex-factor-theorem, complex-exponential-function, addition-law-of-complex-exponential, ising-model-on-a-finite-graph, asano-contraction]
proof: full
sources:
  - ref: borcea-branden-lee-yang-2
    loc: "8절의 첫머리, Theorem 8.1 (p.22)과 그 증명 (p.23), 8.2절, Theorem 8.4 (p.24)와 Remark 8.2 (p.25), 8.3절의 첫머리 (p.26)"
    checked: original
    note: "Theorem 8.1은 외부장이 꼭짓점마다 다른 복소수인 꼴로, 이 항목의 (4)의 뒷부분에 해당한다. Theorem 8.4는 절댓값이 1 이하인 에르미트 행렬의 성분으로 만든 다항식에 대한 것이고, 이 항목의 (1)과 (3)은 그 행렬의 성분이 실수이고 변이 아닌 자리가 1인 경우이다. 출처는 두 정리를 안정 다항식을 보존하는 변환으로 증명하고, 아사노 축약에 기대는 증명이 많다는 것을 8.3절에서 적는다. 이 항목은 아사노 축약으로 증명한다. Remark 8.2는 이 항목의 변 하나의 다항식에 나머지 변수의 일차식을 곱한 것들을 계수끼리 곱해 묶는 Hinkkanen의 증명을 소개한다."
  - ref: ruelle-lee-yang
    loc: "0절 Introduction (p.2), 부록 A1. Lemma (p.12–13), A2. Proposition (p.13–14)"
    checked: original
    note: "0절은 변수마다 일차인 다항식의 모든 변수를 같게 두어 원 정리를 말한다. 부록은 변의 다항식들을 축약으로 이어 붙이는 방법의 근거이다. 출처의 Proposition A2는 두 다항식의 변수를 짝지어 모두 축약하는 꼴이고, 이 항목은 변 하나를 더할 때마다 두 번 축약한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 꼭짓점의 개수를 $n = |V|$로 쓴다. 다중일차다항식, $z^A$, $\mathbb{D}$는 [[asano-contraction|아사노 축약]]의 것이다. $A \subseteq V$일 때 한 끝만 $A$에 있는 변의 집합을 $\delta(A)$로 쓴다. 변 $e$마다 $-1 \le t_e \le 1$인 실수 $t_e$가 정해져 있다고 하고
$$
\begin{aligned}
P_{G;t}(z) &= \sum_{A \subseteq V} \Bigl(\prod_{e \in \delta(A)} t_e\Bigr) z^A, \\
p_{G;t}(u) &= \sum_{A \subseteq V} \Bigl(\prod_{e \in \delta(A)} t_e\Bigr) u^{|A|}
\end{aligned}
$$
로 둔다($z \in \mathbb{C}^V$, $u \in \mathbb{C}$). $p_{G;t}(u)$는 $P_{G;t}$의 모든 변수를 $u$로 둔 값이다. 다음이 성립한다.

1. (안쪽) 모든 $x \in V$에서 $|z_x| < 1$이면 $P_{G;t}(z) \ne 0$이다.
2. (바깥쪽) 모든 $x \in V$에서 $|z_x| > 1$이면 $P_{G;t}(z) \ne 0$이다.
3. (**원 정리**) $p_{G;t}$는 차수가 $n$이고 최고차계수와 상수항이 모두 $1$인 복소 다항함수이고, 그 [[fundamental-theorem-of-algebra|근]]의 절댓값은 모두 $1$이다. 따라서 $|\zeta_1| = \cdots = |\zeta_n| = 1$인 복소수의 열 $\zeta_1, \dots, \zeta_n$이 있어 모든 복소수 $u$에서
   $$
   p_{G;t}(u) = (u - \zeta_1) \cdots (u - \zeta_n)
   $$
   이다.
4. (이징 모형의 분배함수) $E$의 모든 변 $e$에서 $J_e \ge 0$이고 $t_e = \exp(-2J_e)$라 하자. $h \in \mathbb{C}^V$에 대하여
   $$
   \begin{aligned}
   &Z_{G;J}(h) \\
   &\ = \sum_{\sigma} \exp\Bigl(\sum_{e} J_e\sigma_e \\
   &\qquad\qquad + \sum_{x} h_x\sigma_x\Bigr)
   \end{aligned}
   $$
   로 두면($\sigma$는 $\{-1, 1\}^V$, $e$는 $E$, $x$는 $V$ 전체를 움직인다), 모든 $h_x$가 실수일 때 이것은 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 분배함수 $Z_{G;J,h}$이고, 모든 $h \in \mathbb{C}^V$에서
   $$
   \begin{aligned}
   &Z_{G;J}(h) \\
   &= \exp\Bigl(\sum_{e \in E} J_e + \sum_{x \in V} h_x\Bigr) P_{G;t}(z)
   \end{aligned}
   $$
   이다. 여기서 $z_x = \exp(-2h_x)$이다. 모든 $x$에서 $\operatorname{Re} h_x > 0$이거나 모든 $x$에서 $\operatorname{Re} h_x < 0$이면 $Z_{G;J}(h) \ne 0$이다. 특히 모든 $h_x$가 같은 복소수 $s$이고 $\operatorname{Re} s \ne 0$이면 $Z_{G;J}(h) \ne 0$이다.
:::

:::english
Let $G = (V, E)$ be a graph and $n = |V|$. We use multi-affine polynomials, $z^A$ and $\mathbb{D}$ as in the item on the Asano contraction. For $A \subseteq V$ let $\delta(A)$ be the set of edges with exactly one end in $A$. For each edge $e$ let a real number $-1 \le t_e \le 1$ be given, and put
$$
\begin{aligned}
P_{G;t}(z) &= \sum_{A \subseteq V} \Bigl(\prod_{e \in \delta(A)} t_e\Bigr) z^A, \\
p_{G;t}(u) &= \sum_{A \subseteq V} \Bigl(\prod_{e \in \delta(A)} t_e\Bigr) u^{|A|}
\end{aligned}
$$
for $z \in \mathbb{C}^V$ and $u \in \mathbb{C}$. $p_{G;t}(u)$ is the value of $P_{G;t}$ when all variables equal $u$. The following hold.

1. (Inside) If $|z_x| < 1$ for all $x \in V$, then $P_{G;t}(z) \ne 0$.
2. (Outside) If $|z_x| > 1$ for all $x \in V$, then $P_{G;t}(z) \ne 0$.
3. (**Circle theorem**) $p_{G;t}$ is a complex polynomial function of degree $n$ whose leading coefficient and constant term are both $1$, and all its roots have modulus $1$. Hence there is a sequence of complex numbers $\zeta_1, \dots, \zeta_n$ with $|\zeta_1| = \cdots = |\zeta_n| = 1$ such that $p_{G;t}(u) = (u - \zeta_1) \cdots (u - \zeta_n)$ for every complex number $u$.
4. (Partition function of the Ising model) Let $J_e \ge 0$ and $t_e = \exp(-2J_e)$ for all edges $e$. For $h \in \mathbb{C}^V$ put $Z_{G;J}(h) = \sum_{\sigma}\exp(\sum_e J_e\sigma_e + \sum_x h_x\sigma_x)$. If all $h_x$ are real this is the partition function $Z_{G;J,h}$ of the Ising model on $G$, and for every $h \in \mathbb{C}^V$, $Z_{G;J}(h) = \exp(\sum_e J_e + \sum_x h_x)\,P_{G;t}(z)$ with $z_x = \exp(-2h_x)$. If $\operatorname{Re} h_x > 0$ for all $x$, or $\operatorname{Re} h_x < 0$ for all $x$, then $Z_{G;J}(h) \ne 0$. In particular $Z_{G;J}(h) \ne 0$ if all $h_x$ equal the same complex number $s$ and $\operatorname{Re} s \ne 0$.
:::

## 직관

외부장이 실수이면 분배함수는 양수의 합이므로 $0$이 될 수 없습니다. 그런데도 복소수의 근을 묻는 까닭은 로그 때문입니다. $\ln Z$를 근들의 로그의 합으로 나누면, 근이 $h$에서 멀리 있을수록 $\ln Z$는 $h$ 가까이에서 부드럽습니다. 그래프가 커지면서 근이 실수축의 어느 점으로 다가가면 그곳에서 극한의 압력이 꺾일 수 있습니다. 갑작스러운 변화가 어디에서 일어날 수 있는지를 근의 위치가 말해 줍니다.

변수 $u = \exp(-2h)$에서 $h$가 순허수라는 것은 $|u| = 1$이라는 말입니다. 원 정리에 의하면 그래프가 어떤 모양이든, 상호작용의 크기가 얼마이든 근은 모두 이 원 위에만 있습니다. 원이 양의 실수축과 만나는 점은 $u = 1$, 곧 $h = 0$ 하나뿐입니다. 그래서 상호작용이 $0$ 이상이고 외부장이 있는 이징 모형에서는 갑작스러운 변화가 일어날 곳이 없습니다.

증명은 그래프를 변 하나씩 조립합니다. 변 하나짜리 다항식 $1 + t(u + v) + uv$는 원판 안에서 $0$이 되지 않습니다. 이것을 곱하면 변의 양 끝에 새 변수가 생기고, 새 변수를 원래 꼭짓점의 변수와 축약하면 변 하나가 그래프에 붙습니다. 축약은 원판 안에서 $0$이 되지 않는다는 성질을 지킵니다.

## 증명

:::idea
변이 없으면 $P = \prod_x (1 + z_x)$이다. 변 $\{x, y\}$를 더할 때 $1 + t(u + v) + uv$를 곱하고 $z_x$를 $u$와, $z_y$를 $v$와 축약하면 계수가 알맞게 바뀐다. 바깥쪽은 $A$와 $V - A$의 대칭으로 안쪽에 옮긴다.
:::

:::hint
$-1 \le t \le 1$이고 $|v| < 1$일 때 $|1 + tv|^2 - |t + v|^2$을 계산해 보자.
:::

:::hint
$\delta(A) = \delta(V - A)$이다. 모든 $z_x$를 $1/z_x$로 바꾸면 $P$는 어떻게 되는가?
:::

:::proof
**변 하나의 다항식.** $-1 \le t \le 1$이고 $u, v \in \mathbb{D}$이면
$$
1 + t(u + v) + uv \ne 0
$$
이다. $t = 1$이면 왼쪽은 $(1 + u)(1 + v)$이고 $t = -1$이면 $(1 - u)(1 - v)$이므로 $0$이 아니다. $|t| < 1$이라 하자. 왼쪽은 $(1 + tv) + u(t + v)$이고, 켤레를 써서 전개하면
$$
\begin{aligned}
&|1 + tv|^2 - |t + v|^2 \\
&\quad = 1 + t^2|v|^2 - t^2 - |v|^2 \\
&\quad = (1 - t^2)(1 - |v|^2) > 0
\end{aligned}
$$
이다. 따라서 $|u(t + v)| \le |t + v| < |1 + tv|$이다.

**(1)의 증명.** 변의 개수에 대한 귀납법을 쓴다. $E = \emptyset$이면 모든 계수가 $1$이므로 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)에 의해 $P_{G;t}(z) = \prod_{x \in V}(1 + z_x)$이고, $|z_x| < 1$이면 $0$이 아니다.

변이 $k$개인 그래프에서 성립한다고 하고, $G$의 변이 $k + 1$개라 하자. 변 $e = \{x, y\}$를 하나 골라 지운 그래프를 $H$라 하고 $t = t_e$로 쓴다. $P_{H;t}$의 $z^A$의 계수를 $a_A$라 하자. $u$와 $v$를 새 변수라 하고
$$
P_{H;t}(z)\,\bigl(1 + t(u + v) + uv\bigr)
$$
를 생각한다. 귀납 가정과 앞의 계산과 아사노 축약의 (3)에 의해 이것은 $\mathbb{D}$에서 $0$이 되지 않는 다중일차다항식이다. $q_{00} = q_{11} = 1$, $q_{01} = q_{10} = t$라 하면 $z^A u^i v^j$($i, j \in \{0, 1\}$)의 계수는 $a_A q_{ij}$이다. $z_x$와 $u$를 축약하고 새 변수를 다시 $z_x$라 부른다. $x \notin A$인 $A$에서는 $i = 0$인 항이, $x \in A$인 $A$에서는 $i = 1$인 항이 남으므로 $z^Av^j$의 계수는 $x \notin A$이면 $a_Aq_{0j}$, $x \in A$이면 $a_Aq_{1j}$이다. 이어서 $z_y$와 $v$를 축약하고 새 변수를 다시 $z_y$라 부르면, 같은 까닭으로 $z^A$의 계수는 $x$와 $y$ 가운데 하나만 $A$에 들 때 $a_At$이고 아니면 $a_A$이다. $e \in \delta(A)$인 것은 정확히 하나만 들 때이므로 이것은 $P_{G;t}$의 계수이다. 아사노 축약의 (2)를 두 번 쓰면 $P_{G;t}$는 $\mathbb{D}$에서 $0$이 되지 않는다.

**(2)의 증명.** 모든 $x$에서 $|z_x| > 1$이라 하고 $w_x = 1/z_x$로 두자. $\delta(V - A) = \delta(A)$이고 $z^V w^A = z^{V - A}$이므로
$$
z^V P_{G;t}(w) = P_{G;t}(z)
$$
이다. $z^V \ne 0$이고 $|w_x| < 1$이므로 (1)에 의해 오른쪽은 $0$이 아니다.

**(3)의 증명.** $|A| = k$인 $A$에 대한 $\prod_{e \in \delta(A)} t_e$의 합을 $s_k$라 하면 $p_{G;t}(u) = \sum_{k=0}^{n} s_ku^k$이다. $\delta(V) = \delta(\emptyset) = \emptyset$이므로 $s_n = s_0 = 1$이다. (1)과 (2)를 모든 $z_x$가 $u$인 경우에 쓰면, $|u| < 1$이거나 $|u| > 1$일 때 $p_{G;t}(u) \ne 0$이다. $n \ge 1$이므로 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (4)에 의해 $p_{G;t}(u) = (u - \zeta_1) \cdots (u - \zeta_n)$인 열이 있고, (5)에 의해 $\zeta_k$는 모두 근이므로 절댓값이 $1$이다.

**(4)의 증명.** $\sigma \in \{-1, 1\}^V$에 $A = \{x \in V : \sigma_x = -1\}$을 대응시키면 스핀 배열과 $V$의 부분집합이 하나씩 짝지어진다. $\sigma_e = -1$인 것은 정확히 $e \in \delta(A)$일 때이므로
$$
\begin{aligned}
\sum_{e \in E} J_e\sigma_e &= \sum_{e \in E} J_e - 2\sum_{e \in \delta(A)} J_e, \\
\sum_{x \in V} h_x\sigma_x &= \sum_{x \in V} h_x - 2\sum_{x \in A} h_x
\end{aligned}
$$
이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $\sigma$의 항은 $\exp(\sum_e J_e + \sum_x h_x)$와 $\prod_{e \in \delta(A)} t_e$와 $z^A$의 곱이다. 더하면 등식이 나온다. $0 < t_e \le 1$이고 같은 항목의 (6)에 의해 $|z_x| = \exp(-2\operatorname{Re} h_x)$이다. $\operatorname{Re} h_x > 0$이면 $|z_x| < 1$, $\operatorname{Re} h_x < 0$이면 $|z_x| > 1$이므로 (1)과 (2)를 쓰고, 지수함수의 값이 $0$이 아니라는 것((2))을 쓴다.
:::

## 예시와 반례

:::example[꼭짓점이 둘인 그래프]
변 하나로 이어진 두 꼭짓점에서 $p(u) = 1 + 2tu + u^2$입니다. $-1 \le t \le 1$이면 판별식이 $4(t^2 - 1) \le 0$이고 근은 $-t \pm i\sqrt{1 - t^2}$이며 절댓값은 $1$입니다. $t$가 $1$이면, 곧 상호작용이 없으면 두 근이 모두 $-1$입니다. $t$가 작아지면, 곧 상호작용이 세지면 근은 $\pm i$ 쪽으로 움직입니다. $t = 0$은 $J$가 유한한 이징 모형에는 없는 경우이고, 이때 다항식은 두 스핀이 언제나 같은 $1 + u^2$입니다.
:::

:::example[삼각형]
세 변의 $t_e$가 모두 $t$인 삼각형에서는 $\delta(A)$가 공집합이거나 변 둘이므로 $p(u) = 1 + 3t^2u + 3t^2u^2 + u^3$입니다. $(u + 1)(u^2 + (3t^2 - 1)u + 1)$로 나뉘고, $-1 \le t \le 1$이면 $|3t^2 - 1| \le 2$이므로 두 번째 인수의 근도 절댓값이 $1$입니다.
:::

:::counterexample[상호작용이 음수이면]
변 하나의 상호작용이 $J < 0$이면 $t = \exp(-2J) > 1$이고 $1 + 2tu + u^2$의 근은 서로 다른 두 음의 실수 $-t \pm \sqrt{t^2 - 1}$입니다. 둘의 곱이 $1$이므로 하나는 원 안에, 하나는 원 밖에 있습니다. $J \ge 0$이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$1$은 $J_e \ge 0$인 이징 모형의 $p_{G;t}$의 근이 될 수 있는가?]
될 수 없습니다. $t_e > 0$이므로 $p_{G;t}(1)$은 양수의 합입니다. 근은 원 위에 있지만 유한한 그래프에서는 양의 실수축과 만나는 점 $1$을 피합니다. 그래프가 커질 때 근이 $1$로 다가갈 수는 있습니다.
:::

:::check[$n$이 홀수이면 $-1$은 언제나 근인가?]
그렇습니다. $\delta(A) = \delta(V - A)$이고 $(-1)^{|V - A|} = -(-1)^{|A|}$이므로 $p_{G;t}(-1)$에서 $A$와 $V - A$의 항이 서로 지워집니다. 삼각형의 예에서 인수 $u + 1$이 나온 까닭입니다.
:::
