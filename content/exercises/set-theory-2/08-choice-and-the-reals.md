---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[유한집합과 정렬할 수 없는 집합]
집합 $A$에 대하여 $T = (A \times \{0\}) \cup (H(A) \times \{1\})$로 두자. [[squares-and-well-orderability|제곱의 크기와 정렬]]의 (2)의 세 문장은 (가) $A$를 정렬할 수 있다, (나) $|A \times H(A)| \le |T|$, (다) $|T \times T| = |T|$이다.

1. $A$가 원소를 $n$개 갖는 유한집합이라 하자. (가), (나), (다)가 저마다 성립하는 $n \ge 0$을 모두 구하라.
2. $A$가 무한집합이고 정렬할 수 없다고 가정하면 $|T| < |T \times T|$임을 보여라.
:::

:::solution
**1.** (가)는 모든 $n$에서 성립한다. 유한집합은 $\{1, \dots, n\}$의 순서를 옮겨 정렬할 수 있다.

$H(A)$의 원소를 세자. $\alpha \in H(A)$이면 [[order-type-in-a-hartogs-set|순서형과 서수]]의 (3)에 의해 $|H(A)_{\prec \alpha}| \le |A|$이므로 $H(A)_{\prec \alpha}$는 유한집합이고, [[finite-ordinals-and-omega|유한 서수와 ω]]의 (1)에 의해 $\alpha$는 유한 서수이다. $A$의 유한 서수는 $0, 1, \dots, n$이므로 $H(A)$의 원소는 $n + 1$개이다. 따라서 $T$의 원소는 $n + (n + 1) = 2n + 1$개이고 $A \times H(A)$의 원소는 $n(n + 1)$개이다.

유한집합 사이에 단사가 있는 것은 원소의 개수가 크지 않을 때이므로, (나)는 $n(n + 1) \le 2n + 1$, 곧 $n(n - 1) \le 1$과 같다. $n = 0$과 $n = 1$이면 왼쪽이 $0$이어서 성립하고, $n \ge 2$이면 왼쪽이 $2$ 이상이어서 성립하지 않는다. (다)는 $(2n + 1)^2 = 2n + 1$과 같고, $2n + 1 \ge 1$이므로 $2n + 1 = 1$, 곧 $n = 0$일 때에만 성립한다.

| | 성립하는 $n$ |
|---|---|
| (가) | 모든 $n \ge 0$ |
| (나) | $0$, $1$ |
| (다) | $0$ |

세 문장이 같다는 정리에 $A$가 무한집합이라는 가정이 있어야 한다.

**2.** $t$를 $(t, t)$로 보내는 함수는 $T$에서 $T \times T$로의 단사이므로 $|T| \le |T \times T|$이다. $|T| = |T \times T|$라 하면 (다)가 성립하고, $A$는 무한집합이므로 제곱의 크기와 정렬의 (2)에 의해 $A$를 정렬할 수 있다. 이것은 가정에 어긋난다. 따라서 $|T| < |T \times T|$이다. 이 문제는 그런 $A$가 있다고 말하지 않는다.
:::

:::exercise[서수 꼴을 이루는 두 조각]
1. (CHω)가 성립하는 것은 정확히 (CH)가 성립하고 $H(\mathbb{N})$의 앞부분의 단사의 족이 있을 때임을 보여라.
2. (CH)가 성립하고 $\mathbb{R}$을 정렬할 수 없다고 가정하면, $\mathbb{R}$의 비가산 부분집합은 어느 것도 정렬할 수 없고 $|H(\mathbb{N})| \le |\mathbb{R}|$도 성립하지 않음을 보여라.
:::

:::solution
**1.** *(CHω)가 성립한다고 하자.* [[continuum-hypothesis|연속체 가설]]의 (1)에 의해 (CH)가 성립하고, (3)에 의해 $\mathbb{R}$을 정렬할 수 있다. [[countable-ordinals-and-the-reals|가산 서수와 실수]]의 (4)에 의해 $H(\mathbb{N})$의 앞부분의 단사의 족이 있다.

*거꾸로 (CH)가 성립하고 단사의 족이 있다고 하자.* 가산 서수와 실수의 (3)에 의해 $|H(\mathbb{N})| \le |\mathbb{R}|$이다. 연속체 가설의 (1)에 의해 (CHω)가 성립한다.

**2.** $A \subseteq \mathbb{R}$이 비가산이면 (CH)에 의해 $|A| = |\mathbb{R}|$이다. $A$를 정렬할 수 있으면 [[well-ordered-set|정렬집합]]의 (5)의 (iv)에 의해 $\mathbb{R}$도 정렬할 수 있으므로 가정에 어긋난다.

$|H(\mathbb{N})| \le |\mathbb{R}|$이라 하면 연속체 가설의 (1)에 의해 (CHω)가 성립하고, (3)에 의해 $\mathbb{R}$을 정렬할 수 있어 가정에 어긋난다. 이 문제도 그런 상황이 있을 수 있다고 말하지 않는다.
:::

:::exercise[앞부분이 가산인 정렬에서 비가산 집합의 자리]
(CHω)가 성립한다고 하고, $\sqsubseteq$를 [[continuum-hypothesis|연속체 가설]]의 (4)가 주는 $\mathbb{R}$ 위의 정렬 순서라 하자. 곧 모든 $x \in \mathbb{R}$에서 $\mathbb{R}_{\sqsubset x}$는 가산이다. $A \subseteq \mathbb{R}$이 비가산이라 하자.

1. 모든 $y \in \mathbb{R}$에 대하여 $y \sqsubset a$인 $a \in A$가 있음을 보여라.
2. $(A, \sqsubseteq)$는 $H(\mathbb{N})$과 순서동형임을 보여라.
3. 닫힌구간 $[0, 1]$은 $(\mathbb{R}, \sqsubseteq)$의 시작 마디가 아님을 보여라.
:::

:::solution
**1.** 그런 $a$가 없는 $y$가 있다고 하자. $\sqsubseteq$는 전순서이므로 모든 $a \in A$에서 $a \sqsubseteq y$이고 $A \subseteq \mathbb{R}_{\sqsubset y} \cup \{y\}$이다. 오른쪽은 두 가산집합의 합집합이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (5)와 (1)에 의해 $A$는 가산이다. 이것은 모순이다.

**2.** 제한한 순서로 $(A, \sqsubseteq)$는 정렬집합이고 비가산이다. $a \in A$이면 $A_{\sqsubset a} \subseteq \mathbb{R}_{\sqsubset a}$이므로 $A_{\sqsubset a}$는 가산이다. [[countable-ordinals|가산 서수 전체의 집합]]의 (3)에 의해 $(A, \sqsubseteq)$는 $H(\mathbb{N})$과 순서동형이다. 특히 (CHω)에서 $|A| = |H(\mathbb{N})| = |\mathbb{R}|$이다. $A$와 $\mathbb{R}$은 크기뿐 아니라 이 순서로 늘어선 모양까지 같다.

**3.** [[cantor-bernstein-examples|칸토어–베른슈타인 정리의 예]]의 (1)에 의해 $|[0, 1]| = |\mathbb{R}|$이므로 $[0, 1]$은 비가산이다. $[0, 1]$이 시작 마디라 하자. $1$을 $y = 2$에 쓰면 $2 \sqsubset a$인 $a \in [0, 1]$이 있고, 시작 마디의 정의에 의해 $2 \in [0, 1]$이다. 이것은 거짓이다.

같은 논증으로, $\mathbb{R}$과 다른 비가산 집합은 어느 것도 이 순서의 시작 마디가 아니다.
:::

:::exercise[함수 열 하나의 그래프로 평면 덮기]
함수 $f : \mathbb{N} \times \mathbb{R} \to \mathbb{R}$에 대하여 $f_n(x) = f(n, x)$로 쓰고, 모든 $x, y \in \mathbb{R}$에 대하여 $y = f_n(x)$이거나 $x = f_n(y)$인 $n \in \mathbb{N}$이 있을 때 $f$가 평면을 덮는다고 하자. 곧 $f_n$들의 그래프와 그것을 $x$와 $y$를 바꾸어 뒤집은 것들이 평면 전체를 덮는다는 뜻이다.

1. (CHω)가 성립하면 평면을 덮는 $f$가 있음을 보여라.
2. $\mathbb{R}$을 정렬할 수 있고 평면을 덮는 $f$가 있으면 (CHω)가 성립함을 보여라.
:::

:::solution
**1.** $K = H(\mathbb{N})$이라 하고, (CHω)가 주는 전단사 $h : \mathbb{R} \to K$를 하나 잡는다. [[continuum-hypothesis|연속체 가설]]의 (3)에 의해 $\mathbb{R}$을 정렬할 수 있으므로 [[countable-ordinals-and-the-reals|가산 서수와 실수]]의 (4)에 의해 $K$의 앞부분의 단사의 족 $e$가 있다. 곧 $\alpha \in K$마다 $e(\alpha)$는 $K_{\prec \alpha}$에서 $\mathbb{N}$으로의 단사이다.

$x \in \mathbb{R}$이고 $\alpha = h(x)$라 하자. $f_1(x) = x$로 둔다. $n \ge 2$이면, $e(\alpha)(\beta) = n - 1$인 $\beta \prec \alpha$가 있을 때 $f_n(x) = h^{-1}(\beta)$로 두고, 없으면 $f_n(x) = x$로 둔다. $e(\alpha)$가 단사이므로 그런 $\beta$는 많아야 하나이고, 값을 고르는 일 없이 $f$가 정해진다.

$x, y \in \mathbb{R}$이라 하자. $h(y) = h(x)$이면 $y = x = f_1(x)$이다. $h(y) \prec h(x)$이면 $n = e(h(x))(h(y)) + 1$로 둘 때 $n \ge 2$이고 $f_n(x) = h^{-1}(h(y)) = y$이다. $h(x) \prec h(y)$이면 $x$와 $y$를 바꾸어 $f_n(y) = x$인 $n$을 얻는다. 따라서 $f$는 평면을 덮는다.

**2.** 다음과 같이 두자.
$$
\begin{aligned}
A = \{&(x, y) \in \mathbb{R} \times \mathbb{R} : \\
&x = f_n(y) \text{인 } n \in \mathbb{N} \text{이 있다}\}, \\
B = \{&(x, y) \in \mathbb{R} \times \mathbb{R} : \\
&y = f_n(x) \text{인 } n \in \mathbb{N} \text{이 있다}\}
\end{aligned}
$$
$f$가 평면을 덮으므로 $A \cup B = \mathbb{R} \times \mathbb{R}$이다. $y \in \mathbb{R}$이면 $\{x : (x, y) \in A\} = \{f_n(y) : n \in \mathbb{N}\}$은 $\mathbb{N}$의 상이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (i)에 의해 가산이다. 마찬가지로 $x \in \mathbb{R}$이면 $\{y : (x, y) \in B\} = \{f_n(x) : n \in \mathbb{N}\}$은 가산이다. 따라서 $(A, B)$는 [[sierpinski-plane-decomposition|시에르핀스키의 평면 분할]]의 시에르핀스키 분할이고, 그 (2)에 의해 (CHω)가 성립한다.
:::

:::exercise[주기함수 둘의 합인 항등함수]
$0$이 아닌 실수 $T$가 있어 모든 $x \in \mathbb{R}$에서 $p(x + T) = p(x)$인 함수 $p : \mathbb{R} \to \mathbb{R}$을 여기서 주기함수라 하고 $T$를 그 주기라 하자.

1. $B$가 유리수체 $\mathbb{Q}$ 위의 벡터공간 $\mathbb{R}$의 하멜 기저라 하자. $B$의 서로 다른 원소 $b$, $b'$과 좌표함수 $\xi_b$를 써서, $\mathbb{R}$ 위의 항등함수를 주기함수 둘의 합으로 적어라.
2. 1에서 얻은 두 함수는 연속이 아님을 보여라.
3. $\mathbb{R}$ 위의 항등함수는 연속인 주기함수 둘의 합이 아님을 보여라.
:::

:::solution
**1.** [[hamel-basis|하멜 기저]]의 (5)의 (ii)에 의해 $B$는 무한집합이므로 서로 다른 $b, b' \in B$가 있다. $0$은 모든 생성에 드는 벡터이므로 하멜 기저의 (가)에 의해 $B$의 원소가 아니고, $b \ne 0$, $b' \ne 0$이다.
$$
\begin{aligned}
p(x) &= \xi_b(x)\, b, \\
q(x) &= x - \xi_b(x)\, b
\end{aligned}
$$
로 두면 $p(x) + q(x) = x$이다. 하멜 기저의 (3)의 (i)에 의해 $\xi_b(b') = 0$이고 $\xi_b(b) = 1$이므로 모든 $x$에서
$$
\begin{aligned}
p(x + b') &= \bigl(\xi_b(x) + 0\bigr) b = p(x), \\
q(x + b) &= x + b - \bigl(\xi_b(x) + 1\bigr) b \\
&= q(x)
\end{aligned}
$$
이다. $p$의 주기는 $b'$이고 $q$의 주기는 $b$이다.

**2.** $p$가 연속이면 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 그 상수배 $\xi_b = \dfrac{1}{b}\, p$도 연속인데, 이것은 하멜 기저의 (5)의 (iii)에 어긋난다. $q$가 연속이면 $p(x) = x - q(x)$이므로 같은 이유로 $p$도 연속이 되어 앞의 결과에 어긋난다.

**3.** 먼저 연속인 주기함수 $p$가 유계임을 보인다. $T$가 주기이면 $p(x - T) = p((x - T) + T) = p(x)$이므로 $-T$도 주기이다. 그래서 $T > 0$이라 해도 된다. 되풀이하면 모든 정수 $n$에서 $p(x + nT) = p(x)$이다. 실수 $x$에 대하여 $n = \lfloor x / T \rfloor$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $nT \le x < (n + 1)T$이므로 $x - nT \in [0, T]$이고 $p(x) = p(x - nT)$이다. [[continuous-on-closed-interval-is-bounded|닫힌구간 위의 연속함수는 유계이다]]의 (2)에 의해 모든 $t \in [0, T]$에서 $|p(t)| \le M$인 실수 $M$이 있으므로 모든 실수 $x$에서 $|p(x)| \le M$이다.

$p$와 $q$가 연속인 주기함수이면 둘 다 유계이므로 [[bounded-function|유계인 함수]]의 (5)에 의해 $p + q$도 유계이다. 항등함수는 유계가 아니므로 $p + q$와 다르다.
:::

:::exercise[하멜 기저의 크기]
$\mathbb{R}$을 정렬할 수 있다고 하자. $\mathbb{Q}$ 위의 벡터공간 $\mathbb{R}$의 모든 하멜 기저 $B$에 대하여 $|B| = |\mathbb{R}|$임을 보여라.
:::

:::solution
$B \subseteq \mathbb{R}$이므로 $|B| \le |\mathbb{R}|$이고, [[well-ordered-set|정렬집합]]의 (5)의 (iv)에 의해 $B$를 정렬할 수 있다. [[hamel-basis|하멜 기저]]의 (5)의 (ii)에 의해 $B$는 무한집합이다. $|\mathbb{R}| \le |B|$를 보이면 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]로 끝난다.

$P = B \times \mathbb{Q}$라 하자. [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)와 [[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (i)에 의해 $|\mathbb{Q}| = |\mathbb{N}| \le |B|$이므로, [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (2)에 의해 $|P| = |B|$이다. 따라서 $P$는 정렬할 수 있는 무한집합이고, 같은 항목의 (6)에 의해 $|P^{<\omega}| = |P| = |B|$이다.

$s \in P^{<\omega}$가 길이 $n$인 열이고 $s(k) = (b_k, \alpha_k)$일 때
$$
\sigma(s) = \sum_{k=1}^{n} \alpha_k b_k
$$
로 정하자. $n = 0$이면 $\sigma(\emptyset) = 0$이다. $\operatorname{span}_{\mathbb{Q}}[B] = \mathbb{R}$이므로 모든 실수는 $B$의 원소로 된 유한 열의 일차결합이고, 따라서 $\sigma : P^{<\omega} \to \mathbb{R}$은 전사이다. $|P^{<\omega}| = |B|$이므로 $P^{<\omega}$ 위의 정렬 순서가 있다. 그 하나를 정하고, 실수 $x$에 대하여 $\sigma(s) = x$인 $s$ 가운데 가장 작은 것을 $\tau(x)$라 하자. $\sigma(\tau(x)) = x$이므로 $\tau : \mathbb{R} \to P^{<\omega}$는 단사이다. 그러므로
$$
|\mathbb{R}| \le |P^{<\omega}| = |B|
$$
이다.

특히 이 벡터공간의 두 하멜 기저는 크기가 같고, 어느 것도 가산이 아니다.
:::

:::exercise[베른슈타인 집합의 모양]
$B \subseteq \mathbb{R}$이 베른슈타인 집합이라 하자.

1. $a < b$인 모든 실수 $a$, $b$에 대하여 $a < x < b$인 $x \in B$가 있음을 보여라. 따라서 $B$는 $\mathbb{R}$에서 조밀하다.
2. $B$는 열린집합도 닫힌집합도 아님을 보여라.
3. $a \ne 0$이고 $c$가 실수이면 $B' = \{ax + c : x \in B\}$도 베른슈타인 집합임을 보여라.
4. 두 베른슈타인 집합의 교집합은 늘 베른슈타인 집합인가? 합집합은 어떤가?
:::

:::solution
$u < v$이면 닫힌구간 $[u, v]$는 완전집합이다. [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (2)에 의해 닫힌집합이고, 그 점 $x$와 실수 $r > 0$에 대하여 $x$와의 거리가 $r$보다 작은 $[u, v]$의 점이 $x$ 말고도 있어 고립점이 없기 때문이다.

**1.** $a < u < v < b$인 $u$, $v$를 잡는다. 예를 들어 $u = \dfrac{2a + b}{3}$, $v = \dfrac{a + 2b}{3}$이다. $[u, v]$는 완전집합이므로 [[bernstein-set|완전집합과 베른슈타인 집합]]의 정의에 의해 $[u, v] \cap B \ne \emptyset$이다. 그 원소 $x$는 $a < x < b$이다. [[dense-subsets-of-the-reals|실수의 조밀한 부분집합]]의 (1)에 의해 $B$는 조밀하다.

**2.** 1에 의해 $B$는 공집합이 아니다. $B$가 열린집합이라 하고 $x \in B$를 잡으면, $x$와의 거리가 $r$보다 작은 실수가 모두 $B$에 드는 $r > 0$이 있다. 그러면 완전집합 $\left[x - \tfrac{r}{2}, x + \tfrac{r}{2}\right]$가 $B$에 포함되는데, 이것은 완전집합과 베른슈타인 집합의 (3)의 (다)에 어긋난다. 따라서 베른슈타인 집합은 열린집합이 아니다.

$B$가 닫힌집합이면 $\mathbb{R} - B$가 열린집합이다. 그런데 같은 (3)에 의해 $\mathbb{R} - B$도 베른슈타인 집합이므로 앞의 결과에 어긋난다.

**3.** $\varphi(x) = ax + c$로 두면 $\varphi : \mathbb{R} \to \mathbb{R}$은 전단사이고 $|\varphi(x) - \varphi(y)| = |a| \, |x - y|$이다. $P$를 완전집합이라 하고 $P_0 = \varphi^{-1}(P)$라 하자.

*$P_0$은 완전집합이다.* $\varphi$가 전사이므로 $P_0 \ne \emptyset$이다. $x \notin P_0$이면 $\varphi(x) \notin P$이고, $P$가 닫혀 있으므로 $\varphi(x)$와의 거리가 $r$보다 작은 $P$의 점이 없는 $r > 0$이 있다. $|x - y| < \dfrac{r}{|a|}$이면 $|\varphi(x) - \varphi(y)| < r$이므로 $y \notin P_0$이다. 따라서 $P_0$은 닫혀 있다. $x \in P_0$이고 $r > 0$이면, $\varphi(x)$는 $P$의 고립점이 아니므로 $\varphi(x)$와 다르고 거리가 $|a| r$보다 작은 $z \in P$가 있다. $\varphi^{-1}(z)$는 $x$와 다른 $P_0$의 점이고 $x$와의 거리는 $r$보다 작다. 따라서 $P_0$에는 고립점이 없다.

$B$가 베른슈타인 집합이므로 $P_0 \cap B$의 원소 $x$와 $P_0 - B$의 원소 $y$가 있다. $\varphi(x) \in P \cap B'$이다. $\varphi$가 단사이므로 $\varphi(y) \notin B'$이고, $\varphi(y) \in P - B'$이다. $P$가 임의였으므로 $B'$은 베른슈타인 집합이다.

**4.** 둘 다 아니다. $\mathbb{R} - B$도 베른슈타인 집합인데 $B \cap (\mathbb{R} - B) = \emptyset$이고 $B \cup (\mathbb{R} - B) = \mathbb{R}$이다. $\emptyset$은 완전집합 $[0, 1]$과 만나지 않고, $[0, 1] - \mathbb{R} = \emptyset$이므로 둘 다 베른슈타인 집합이 아니다.
:::

:::exercise[가산 개의 점에 모인 측도]
(CHω)가 성립한다고 하자. $\mu$를 $\mathbb{R}$ 위의 전체 측도이고 유한 측도인 것이라 하고
$$
N = \{x \in \mathbb{R} : \mu(\{x\}) > 0\}
$$
으로 두자.

1. 자연수 $j$마다 $N_j = \left\{x \in \mathbb{R} : \mu(\{x\}) > \tfrac{1}{j}\right\}$은 유한집합임을 보여라.
2. $N$은 가산임을 보여라.
3. 모든 $A \subseteq \mathbb{R}$에서 $\mu(A) = \mu(A \cap N)$임을 보여라. 따라서 $\mu(A) = 0$인 것은 정확히 $A \cap N = \emptyset$일 때이다.
:::

:::solution
**1.** $N_j$가 서로 다른 원소 $x_1, \dots, x_m$을 가지면 [[measure|측도와 측도공간]]의 (1)의 (ii)와 (2)에 의해
$$
\frac{m}{j} \le \sum_{i=1}^{m} \mu(\{x_i\}) \le \mu(\mathbb{R})
$$
이므로 $m \le j\,\mu(\mathbb{R})$이다. $\mu(\mathbb{R})$은 실수이므로 이런 $m$은 어떤 자연수를 넘지 못한다. 무한집합에는 원소를 $m$개 갖는 부분집합이 모든 $m$에서 있으므로 $N_j$는 유한집합이다.

**2.** $\mu(\{x\}) > 0$이면 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\tfrac{1}{j} < \mu(\{x\})$인 자연수 $j$가 있다. 따라서 $N = \bigcup_{j \in \mathbb{N}} N_j$이다. [[continuum-hypothesis|연속체 가설]]의 (3)에 의해 $\mathbb{R}$ 위의 정렬 순서가 있다. 그 하나로 $\mathbb{R}$을 정렬집합으로 보면, $N_j$가 유한집합이므로 $x \in N_j$보다 앞에 있는 $N_j$의 원소는 유한 개이다. [[unions-of-subsets-of-a-well-ordered-set|정렬집합의 부분집합들의 합집합]]의 (5)에 의해 $N$은 가산이다. $N_j$마다 원소를 늘어놓는 차례를 따로 고르지 않고 정렬 순서 하나로 한꺼번에 정했다.

**3.** $A \subseteq \mathbb{R}$에서 $\nu(A) = \mu(A - N)$으로 정한 함수 $\nu$는 $\mu$를 $\mathbb{R} - N$으로 축약한 측도이므로 [[measure-examples|측도의 예]]의 (6)의 (i)에 의해 $\mathbb{R}$ 위의 전체 측도이고, $\nu(\mathbb{R}) \le \mu(\mathbb{R})$이므로 유한 측도이다. $x \in N$이면 $\nu(\{x\}) = \mu(\emptyset) = 0$이고, $x \notin N$이면 $\nu(\{x\}) = \mu(\{x\}) = 0$이다. 곧 $\nu$는 점에서 $0$이다. [[no-total-measure-on-countable-ordinals|모든 부분집합을 재는 측도]]의 (4)에 의해 $\nu$는 영측도이다. 따라서 측도와 측도공간의 (1)의 (iii)에 의해
$$
\begin{aligned}
\mu(A) &= \mu(A \cap N) + \mu(A - N) \\
&= \mu(A \cap N)
\end{aligned}
$$
이다.

$A \cap N = \emptyset$이면 $\mu(A) = \mu(\emptyset) = 0$이다. $x \in A \cap N$이 있으면 단조성에 의해 $\mu(A) \ge \mu(\{x\}) > 0$이다.
:::
