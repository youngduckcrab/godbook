---
written_by: Claude
status: reviewed
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.4 Bell Numbers, Exercises 1.4 의 5번, pp.26–27 — 문제 '이웃한 두 수를 떼어 놓는 분할'과 같은 대상(이웃한 정수가 한 조각에 없는 분할을 조각의 개수로 나누어 센다)"
added: 2027-01-02
---

:::exercise[여섯 사람을 조와 탁자로 나누기]
여섯 사람이 있다.

1. 이름 없는 두 조로 나누는 방법은 몇 가지인가? 빈 조는 없다.
2. 이름 없는 둥근 탁자 둘에 나누어 앉는 방법은 몇 가지인가? 빈 탁자는 없고, 저마다 오른쪽에 앉은 사람이 같으면 같은 방법으로 본다. 혼자 앉은 사람의 오른쪽 사람은 자기 자신으로 본다.
3. 2를 점화식을 쓰지 않고 두 탁자의 사람 수로 나누어 다시 세어라.
4. 탁자의 개수를 정하지 않으면 모두 몇 가지인가?
:::

:::solution
**1.** 조각이 둘인 분할의 수이므로 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (4)에 의해 $S(6, 2) = 2^5 - 1 = 31$가지이다.

**2.** 사람마다 오른쪽 사람을 대응시키면 여섯 사람의 치환이 되고, 한 탁자에 앉은 사람 전체가 궤도 하나이다. 따라서 답은 [[stirling-number-of-the-first-kind|제1종 스털링 수]]의 (1)에 의해 궤도가 둘인 치환의 수 $|s(6, 2)|$이다. 같은 항목의 (5)에 의해 $|s(n, 1)| = (n - 1)!$이고 (2)에 의해 $|s(2, 2)| = 1$이므로, (3)의 점화식으로
$$
\begin{aligned}
|s(3, 2)| &= 1 + 2 \cdot 1 = 3, \\
|s(4, 2)| &= 2 + 3 \cdot 3 = 11, \\
|s(5, 2)| &= 6 + 4 \cdot 11 = 50, \\
|s(6, 2)| &= 24 + 5 \cdot 50 = 274
\end{aligned}
$$
이다. 답은 $274$가지이다.

**3.** 정해진 $m$명($m \ge 1$)이 한 탁자에 앉는 방법은 (5)에 의해 $(m - 1)!$가지이다. 두 탁자의 사람 수는 $1$과 $5$, $2$와 $4$, $3$과 $3$ 가운데 하나이다.

- $1$과 $5$: 혼자 앉을 사람을 고르는 방법이 $6$가지이고 나머지가 앉는 방법이 $4! = 24$가지이므로 $144$가지이다.
- $2$와 $4$: 둘을 고르는 방법이 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(6, 2) = 15$가지이고, 앉는 방법이 $1! \cdot 3! = 6$가지이므로 $90$가지이다.
- $3$과 $3$: 셋을 고르면 나머지 셋도 정해지는데, 탁자에 이름이 없으므로 두 선택이 같은 나눔을 준다. 그래서 나누는 방법은 $C(6, 3) / 2 = 10$가지이다. 앉는 방법이 $2! \cdot 2! = 4$가지이므로 $40$가지이다.

더하면 $144 + 90 + 40 = 274$이다.

**4.** 궤도의 개수를 정하지 않은 치환의 수이므로 (4)에 의해 $6! = 720$가지이다.
:::

:::exercise[내림 곱으로 구하는 네제곱의 합]
$P(m, k)$는 [[number-of-injections|순열의 수]]이다. $m$, $k$, $N$은 $0$ 이상인 정수이다.

1. $P(m + 1, k + 1) - P(m, k + 1) = (k + 1)\,P(m, k)$임을 보여라.
2. $(k + 1) \sum_{m=0}^{N-1} P(m, k) = P(N, k + 1)$임을 보여라. $N = 0$이면 왼쪽의 합은 빈 합 $0$이다.
3. $0^4 + 1^4 + \cdots + (N - 1)^4$을 $P(N, 2)$, $P(N, 3)$, $P(N, 4)$, $P(N, 5)$로 나타내고 $N = 6$에서 확인하라.
:::

:::solution
**1.** [[number-of-injections|단사의 개수와 순열의 수]]의 (4)에 의해 $P(m + 1, k + 1) = (m + 1)P(m, k)$이고, (1)에 의해 $P(m, k + 1) = P(m, k)(m - k)$이다. 빼면
$$
\begin{aligned}
&\bigl((m + 1) - (m - k)\bigr) P(m, k) \\
&\quad = (k + 1) P(m, k)
\end{aligned}
$$
이다.

**2.** $N$에 대한 [[mathematical-induction|귀납법]]을 $N = 0$에서 시작한다. $N = 0$이면 왼쪽은 $0$이고, $k + 1 > 0$이므로 같은 항목의 (3)에 의해 $P(0, k + 1) = 0$이다. $N$에서 성립하면 1에 의해
$$
\begin{aligned}
&(k + 1) \sum_{m=0}^{N} P(m, k) \\
&\quad = P(N, k + 1) + (k + 1)P(N, k) \\
&\quad = P(N + 1, k + 1)
\end{aligned}
$$
이므로 $N + 1$에서도 성립한다.

**3.** [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (2)와 (4)에 의해 $S(4, 0) = 0$, $S(4, 1) = 1$, $S(4, 2) = 7$, $S(4, 3) = 6$, $S(4, 4) = 1$이다. [[falling-power-polynomial|내림 곱 다항식]]의 (3)에서 $n = 4$로 두고 $m$을 대입하면 그 항목의 (2)에 의해
$$
\begin{aligned}
m^4 = {}&P(m, 1) + 7P(m, 2) \\
&+ 6P(m, 3) + P(m, 4)
\end{aligned}
$$
이다. 이것을 $0 \le m \le N - 1$에서 더하고 2를 $k = 1, 2, 3, 4$에 쓰면
$$
\begin{aligned}
\sum_{m=0}^{N-1} m^4 = {}&\frac{P(N, 2)}{2} + \frac{7P(N, 3)}{3} \\
&+ \frac{6P(N, 4)}{4} + \frac{P(N, 5)}{5}
\end{aligned}
$$
이다.

$N = 6$이면 $P(6, 2) = 30$, $P(6, 3) = 120$, $P(6, 4) = 360$, $P(6, 5) = 720$이므로 오른쪽은 $15 + 280 + 540 + 144 = 979$이다. 직접 더하면 $0 + 1 + 16 + 81 + 256 + 625 = 979$이다.
:::

:::exercise[이웃한 두 수를 떼어 놓는 분할]
$n$이 자연수이고 $k \ge 0$이 정수일 때, $\{1, \dots, n\}$의 분할 가운데 조각이 $k$개이고 $1 \le i \le n - 1$인 어떤 $i$에서도 $i$와 $i + 1$이 같은 조각에 있지 않은 것의 개수를 $D(n, k)$라 하자.

1. $n \ge 1$, $k \ge 1$이면
   $$
   \begin{aligned}
   &D(n + 1, k) \\
   &\quad = D(n, k - 1) \\
   &\qquad + (k - 1)\,D(n, k)
   \end{aligned}
   $$
   임을 보여라.
2. $n \ge 1$, $k \ge 1$이면 $D(n, k) = S(n - 1, k - 1)$임을 보여라.
3. 이웃한 두 수가 같은 조각에 없는 $\{1, \dots, n\}$의 분할은 모두 $\operatorname{Bell}(n - 1)$개임을 보여라.
:::

:::solution
문제의 조건을 만족하는 분할을 "떨어진 분할"이라 부르자.

**1.** $\{1, \dots, n + 1\}$의 떨어진 분할 $\rho$로서 조각이 $k$개인 것을 둘로 나눈다.

*$\{n + 1\} \in \rho$일 때.* [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (1)에 의해 $\rho - \{\{n + 1\}\}$은 $\{1, \dots, n\}$의 분할이고, 조각이 $k - 1$개이며 떨어진 분할이다. 거꾸로 $\{1, \dots, n\}$의 떨어진 분할에 조각 $\{n + 1\}$을 더하면 $n$과 $n + 1$이 다른 조각에 있으므로 떨어진 분할이다. 두 일은 서로를 되돌리므로 이런 $\rho$는 $D(n, k - 1)$개이다.

*$\{n + 1\} \notin \rho$일 때.* $n + 1$이 든 조각을 $X_0$이라 하면 $X_0 - \{n + 1\}$은 공집합이 아니다. $\rho$에서 $X_0$을 $X_0 - \{n + 1\}$로 바꾼 것을 $p(\rho)$라 하자. $p(\rho)$는 $\{1, \dots, n\}$의 분할이고 조각이 $k$개이며, 원소를 하나 지웠을 뿐이므로 떨어진 분할이다.

이제 $\{1, \dots, n\}$의 떨어진 분할 $\pi$로서 조각이 $k$개인 것을 하나 잡고 $p(\rho) = \pi$인 $\rho$를 센다. 그런 $\rho$는 $\pi$의 조각 $Y$ 하나를 골라 $Y \cup \{n + 1\}$로 바꾼 것이고, $Y$가 다르면 $n + 1$과 함께 있는 원소가 달라 $\rho$도 다르다. 그 $\rho$가 떨어진 분할인 것은 정확히 $n \notin Y$일 때이다. $n$은 $\pi$의 조각 가운데 정확히 하나에 들어 있으므로 고를 수 있는 $Y$는 $k - 1$개이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 이런 $\rho$는 $(k - 1)D(n, k)$개이다.

두 경우를 더하면 주장이 나온다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)).

**2.** $n$에 대한 [[mathematical-induction|귀납법]]으로, 모든 $k \ge 1$에서 한꺼번에 보인다.

$n = 1$이면 분할은 $\{\{1\}\}$ 하나이고 떨어진 분할이다. 그래서 $D(1, 1) = 1 = S(0, 0)$이고, $k \ge 2$이면 $D(1, k) = 0 = S(0, k - 1)$이다([[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (2)).

$n$에서 성립한다고 하자. $k \ge 2$이면 1과 귀납 가정에 의해
$$
\begin{aligned}
&D(n + 1, k) \\
&\quad = S(n - 1, k - 2) \\
&\qquad + (k - 1)\,S(n - 1, k - 1) \\
&\quad = S(n, k - 1)
\end{aligned}
$$
이다. 마지막 등식은 제2종 스털링 수의 (3)의 점화식이다. $k = 1$이면 1에 의해 $D(n + 1, 1) = D(n, 0)$이다. $n \ge 1$이면 $\{1, \dots, n\}$의 분할에는 조각이 적어도 하나 있으므로 이 수는 $0$이고, $n \ge 1$이므로 $S(n, 0) = 0$이다.

**3.** $n \ge 1$이므로 분할의 조각은 $1$개 이상이고 크기가 같은 조각으로 나눈 유한집합의 (2)에 의해 $n$개 이하이다. 2와 [[bell-number|벨 수]]의 (1)에 의해 개수는
$$
\begin{aligned}
\sum_{k=1}^{n} D(n, k) &= \sum_{k=1}^{n} S(n - 1, k - 1) \\
&= \sum_{j=0}^{n-1} S(n - 1, j) \\
&= \operatorname{Bell}(n - 1)
\end{aligned}
$$
이다. 예를 들어 $n = 5$이면 $\operatorname{Bell}(4) = 15$개이다.
:::

:::exercise[대칭적이고 추이적인 관계의 개수]
$A$가 원소를 $n$개 갖는 집합이라 하자($n \ge 0$).

1. $R$이 $A$ 위의 대칭적이고 추이적인 관계이고 $T = \{x \in A : x R x\}$라 하자. $R \subseteq T \times T$이고 $R$은 $T$ 위의 동치관계임을 보여라.
2. $A$ 위의 대칭적이고 추이적인 관계는 모두 $\operatorname{Bell}(n + 1)$개임을 보여라.
3. $n = 3$일 때 대칭적이고 추이적이지만 반사적이 아닌 관계는 몇 개인가?
:::

:::solution
**1.** $x R y$라 하자. 대칭적이므로 $y R x$이다. $x R y$, $y R x$와 추이성에서 $x R x$이고, $y R x$, $x R y$와 추이성에서 $y R y$이다. 따라서 $x, y \in T$이고 $R \subseteq T \times T$이다. $T$의 정의에 의해 $R$은 $T$ 위에서 반사적이고, 대칭성과 추이성은 가정이므로 $R$은 $T$ 위의 [[equivalence-relation|동치관계]]이다.

**2.** 대칭적이고 추이적인 관계 $R$에 $T_R = \{x \in A : x R x\} \in \mathscr{P}(A)$를 대응시킨다. $T \subseteq A$를 하나 잡자. $T_R = T$인 $R$은 1에 의해 $T$ 위의 동치관계이다. 거꾸로 $T$ 위의 동치관계 $E$는 $A \times A$의 부분집합으로 보아도 대칭적이고 추이적이다. $E$의 쌍은 모두 $T \times T$에 들고 $T$ 위에서 반사적이므로 $T_E = T$이다. 따라서 $T$ 위의 섬유는 $T$ 위의 동치관계 전체의 집합이고, [[bell-number|벨 수]]의 (2)에 의해 원소를 $\operatorname{Bell}(|T|)$개 갖는다.

[[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 구하는 개수는 $\operatorname{Bell}(|T|)$를 모든 $T \in \mathscr{P}(A)$에서 더한 것이다. 원소가 $k$개인 $T$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(n, k)$개이므로, $T$를 원소의 개수로 묶으면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)) 이 합은
$$
\begin{aligned}
&\sum_{k=0}^{n} C(n, k)\operatorname{Bell}(k) \\
&\quad = \operatorname{Bell}(n + 1)
\end{aligned}
$$
이다. 마지막 등식은 벨 수의 (3)이다.

**3.** 2에 의해 대칭적이고 추이적인 관계는 $\operatorname{Bell}(4) = 15$개이다. 그 가운데 반사적인 것은 동치관계이고 $\operatorname{Bell}(3) = 5$개이므로, 반사적이 아닌 것은 $15 - 5 = 10$개이다.
:::

:::exercise[소수 p 와 S(p, k)]
$p$가 소수라 하자.

1. $2 \le k \le p - 1$인 정수 $k$에서 $p \mid S(p, k)$임을 보여라.
2. $\operatorname{Bell}(p) \equiv 2 \pmod p$임을 보여라.
3. 소수가 아닌 $4$를 $p$ 자리에 넣으면 1과 2가 모두 거짓임을 보여라.
:::

:::solution
**1.** [[surjections-and-stirling-numbers|전사와 제2종 스털링 수]]의 (2)를 $n = p$와 $n = 1$에 쓰고 빼면
$$
\begin{aligned}
&k!\,S(p, k) - k!\,S(1, k) \\
&\quad = \sum_{j=0}^{k} (-1)^j\, C(k, j)\, \\
&\qquad \cdot \bigl((k - j)^p - (k - j)\bigr)
\end{aligned}
$$
이다. [[fermats-little-theorem|페르마의 소정리]]의 2에 의해 모든 $j$에서 $(k - j)^p - (k - j)$는 $p$의 배수이므로 오른쪽은 $p$의 배수이다. $k \ge 2 > 1$이므로 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (2)에 의해 $S(1, k) = 0$이다. 따라서 $p \mid k!\,S(p, k)$이다.

$k! = 1 \cdot 2 \cdots k$의 인수는 모두 $1$ 이상 $p - 1$ 이하이므로 $p$의 배수가 아니고, [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $p \nmid k!$이다. 같은 항목의 1에 의해 $p \mid S(p, k)$이다.

**2.** [[bell-number|벨 수]]의 (1)에 의해 $\operatorname{Bell}(p)$는 $0 \le k \le p$에서 $S(p, k)$를 더한 것이다. 제2종 스털링 수의 (2)와 (4)에 의해 $S(p, 0) = 0$, $S(p, 1) = 1$, $S(p, p) = 1$이고, $p \ge 2$이므로 $k = 1$과 $k = p$는 서로 다른 항이다. 나머지 항은 $2 \le k \le p - 1$인 것이고 1에 의해 모두 $p$의 배수이다($p = 2$이면 그런 항이 없다). 따라서 $\operatorname{Bell}(p) \equiv 1 + 1 = 2 \pmod p$이다. 예를 들어 $\operatorname{Bell}(5) = 52 = 5 \cdot 10 + 2$이다.

**3.** $S(4, 2) = 2^3 - 1 = 7$은 $4$의 배수가 아니다. 또 $\operatorname{Bell}(4) = 15 = 4 \cdot 3 + 3$이므로 $\operatorname{Bell}(4) \equiv 3 \pmod 4$이고, $3 - 2 = 1$은 $4$의 배수가 아니므로 $\operatorname{Bell}(4) \equiv 2 \pmod 4$는 거짓이다.
:::

:::exercise[혼자인 원소가 없는 분할]
원소가 $n$개인 집합의 분할 가운데 원소가 하나뿐인 조각이 없는 것의 개수를 $V(n)$이라 하자($n \ge 0$). 전단사로 분할을 옮기면 조각의 크기가 그대로이므로 이 수는 $n$으로 정해진다. $E$와 $G$는 [[generating-functions-of-stirling-numbers|스털링 수와 벨 수의 생성함수]]의 것, 곧 모든 항이 $1$인 수열과 벨 수의 수열의 지수 생성함수이다.

1. $\operatorname{Bell}(n) = \sum_{k=0}^{n} C(n, k)\,V(k)$임을 보여라.
2. $H = \sum_{n \ge 0} \frac{V(n)}{n!} X^n$이라 하면 $G = HE$임을 보여라.
3. $F = \sum_{n \ge 0} \frac{(-1)^n}{n!} X^n$이라 하면 $EF = 1$임을 보이고, 이로부터
   $$
   \begin{aligned}
   &V(n) \\
   &\quad = \sum_{k=0}^{n} (-1)^{n-k}\, C(n, k) \\
   &\qquad \cdot \operatorname{Bell}(k)
   \end{aligned}
   $$
   를 이끌어 내라.
4. $V(5)$를 3으로 구하고 직접 세어 확인하라.
:::

:::solution
아래에서 $0 \le k \le n$이면
$$
\frac{C(n, k)}{n!} = \frac{1}{k!} \cdot \frac{1}{(n - k)!}
$$
이라는 것을 쓴다. 이것을 (가)라 하자. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (2)에 의해 $k!\,C(n, k) = P(n, k)$이고($k = 0$이면 $0! = 1$이므로 역시 성립한다), [[number-of-injections|단사의 개수와 순열의 수]]의 (5)의 (iii)에 의해 $P(n, k)\,(n - k)! = n!$이기 때문이다.

**1.** $A$가 원소를 $n$개 갖는 집합이라 하자. $A$의 분할 $\pi$에, 원소가 둘 이상인 조각에 든 원소 전체의 집합 $U \subseteq A$를 대응시킨다. $U$를 하나 정했을 때 그것에 대응하는 분할은 $U$의 분할로서 혼자인 원소가 없는 것에, $A - U$의 원소마다 조각 $\{x\}$를 더한 것이다. 그래서 $U$ 위의 섬유는 원소를 $V(|U|)$개 갖는다. 원소가 $k$개인 $U$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(n, k)$개이므로, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $U$의 크기로 묶어 더하면 주장이 나온다.

**2.** [[formal-power-series|형식적 멱급수환]]의 곱의 정의와 (가)와 1에 의해
$$
\begin{aligned}
\operatorname{coef}_n(HE) &= \sum_{k=0}^{n} \frac{V(k)}{k!} \cdot \frac{1}{(n - k)!} \\
&= \frac{1}{n!} \sum_{k=0}^{n} C(n, k)\,V(k) \\
&= \frac{\operatorname{Bell}(n)}{n!}
\end{aligned}
$$
이고, 이것은 $\operatorname{coef}_n(G)$이다.

**3.** 곱의 정의와 (가)에 의해
$$
\begin{aligned}
&\operatorname{coef}_n(EF) \\
&\quad = \sum_{k=0}^{n} \frac{1}{k!} \cdot \frac{(-1)^{n-k}}{(n - k)!} \\
&\quad = \frac{1}{n!} \sum_{k=0}^{n} C(n, k)\,(-1)^{n-k}
\end{aligned}
$$
이다. 마지막 합은 [[binomial-theorem|이항정리]]의 (1)에 $a = 1$, $b = -1$을 넣은 $(1 + (-1))^n = 0^n$이다. $n = 0$이면 $1$이고 $n \ge 1$이면 $0$이므로 $EF = 1$이다.

2의 양변에 $F$를 곱하면 $GF = HEF = H$이다. $n$차 계수를 견주고 (가)를 쓰면
$$
\begin{aligned}
\frac{V(n)}{n!} &= \sum_{k=0}^{n} \frac{\operatorname{Bell}(k)}{k!} \cdot \frac{(-1)^{n-k}}{(n - k)!} \\
&= \frac{1}{n!} \sum_{k=0}^{n} (-1)^{n-k}\, C(n, k) \\
&\qquad \cdot \operatorname{Bell}(k)
\end{aligned}
$$
이고, 양변에 $n!$을 곱하면 된다.

**4.** $\operatorname{Bell}(0), \dots, \operatorname{Bell}(5)$는 $1, 1, 2, 5, 15, 52$이고 $C(5, k)$는 $1, 5, 10, 10, 5, 1$이므로
$$
\begin{aligned}
V(5) &= -1 + 5 - 20 + 50 - 75 + 52 \\
&= 11
\end{aligned}
$$
이다. 직접 세면, 조각이 모두 둘 이상이고 크기의 합이 $5$인 것은 조각 하나($1$가지)이거나 크기가 $2$와 $3$인 두 조각(둘을 고르는 $C(5, 2) = 10$가지)뿐이다. $1 + 10 = 11$이다.
:::

:::exercise[올림 곱을 내림 곱으로 펼치기]
$0$ 이상인 정수 $n$, $m$에 대하여
$$
L(n, m) = \sum_{k=0}^{n} |s(n, k)|\,S(k, m)
$$
이라 하자.

1. $\mathbb{Z}[X]$에서 $X^{\overline{n}} = \sum_{m=0}^{n} L(n, m)\,X^{\underline{m}}$임을 보여라.
2. $n \ge 0$, $m \ge 1$이면
   $$
   \begin{aligned}
   &L(n + 1, m) \\
   &\quad = L(n, m - 1) \\
   &\qquad + (n + m)\,L(n, m)
   \end{aligned}
   $$
   임을 보여라.
3. $n \ge 1$이면 $L(n, 0) = 0$임을 확인하고, $L(4, m)$을 $1 \le m \le 4$에서 구하라. $X$에 $2$를 대입해 확인하라.
:::

:::solution
**1.** [[stirling-number-of-the-first-kind|제1종 스털링 수]]의 (6)에 의해 $X^{\overline{n}} = \sum_{k=0}^{n} |s(n, k)|\,X^k$이다. [[falling-power-polynomial|내림 곱 다항식]]의 (3)에 의해 $X^k = \sum_{m=0}^{k} S(k, m)\,X^{\underline{m}}$이고, $m > k$이면 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (2)에 의해 $S(k, m) = 0$이므로 $k \le n$일 때 이 합을 $m = n$까지 늘려도 된다. 넣고 더하는 순서를 바꾸면([[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (4))
$$
\begin{aligned}
&X^{\overline{n}} \\
&\quad = \sum_{k=0}^{n} |s(n, k)| \sum_{m=0}^{n} S(k, m)\,X^{\underline{m}} \\
&\quad = \sum_{m=0}^{n} L(n, m)\,X^{\underline{m}}
\end{aligned}
$$
이다.

**2.** 내림 곱 다항식의 (1)에 의해 $X^{\overline{n+1}} = X^{\overline{n}}(X + n)$이고 $X \cdot X^{\underline{m}} = X^{\underline{m+1}} + mX^{\underline{m}}$이다. 1의 등식에 $X + n$을 곱하면
$$
\begin{aligned}
&X^{\overline{n+1}} \\
&\quad = \sum_{m=0}^{n} L(n, m)\bigl(X^{\underline{m+1}} \\
&\qquad\qquad + (n + m)X^{\underline{m}}\bigr)
\end{aligned}
$$
이다. $1 \le m \le n + 1$일 때 오른쪽에서 $X^{\underline{m}}$의 계수를 모으면 $L(n, m - 1) + (n + m)L(n, m)$이다. $m = n + 1$이면 둘째 항이 나오지 않는데, 이때 $k \le n < m$인 모든 $k$에서 $S(k, m) = 0$이라 $L(n, n + 1) = 0$이므로 같은 식이다. 한편 1을 $n + 1$에 쓰면 $X^{\underline{m}}$의 계수는 $L(n + 1, m)$이다. 내림 곱 다항식의 (4)에 의해 두 계수가 같다.

$m > n + 1$이면 $S(k, m)$($k \le n + 1$)과 $S(k, m - 1)$($k \le n$)이 모두 $0$이므로 $L(n + 1, m)$, $L(n, m - 1)$, $L(n, m)$이 모두 $0$이고 등식이 성립한다.

**3.** $n \ge 1$이면 $|s(n, 0)| = 0$이고 $k \ge 1$에서 $S(k, 0) = 0$이므로 $L(n, 0)$의 항은 모두 $0$이다. $L(1, 1) = |s(1, 1)|\,S(1, 1) = 1$에서 시작해 2를 되풀이한다. $m > n$이면 $L(n, m) = 0$이다.
$$
\begin{aligned}
L(2, 1) &= 0 + 2 \cdot 1 = 2, \\
L(2, 2) &= 1 + 3 \cdot 0 = 1, \\
L(3, 1) &= 0 + 3 \cdot 2 = 6, \\
L(3, 2) &= 2 + 4 \cdot 1 = 6, \\
L(3, 3) &= 1 + 5 \cdot 0 = 1, \\
L(4, 1) &= 0 + 4 \cdot 6 = 24, \\
L(4, 2) &= 6 + 5 \cdot 6 = 36, \\
L(4, 3) &= 6 + 6 \cdot 1 = 12, \\
L(4, 4) &= 1 + 7 \cdot 0 = 1
\end{aligned}
$$
$X^{\overline{4}}$에 $2$를 대입하면 $2 \cdot 3 \cdot 4 \cdot 5 = 120$이다. 내림 곱 다항식의 (2)에 의해 $X^{\underline{1}}$, $X^{\underline{2}}$, $X^{\underline{3}}$, $X^{\underline{4}}$에 $2$를 대입한 값은 $2, 2, 0, 0$이므로 오른쪽은 $24 \cdot 2 + 36 \cdot 2 = 120$이다.
:::
