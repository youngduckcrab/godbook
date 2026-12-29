---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-ergodic-theory
    loc: "Dynamics/Ergodic/Extreme.lean, eq_of_absolutelyContinuous (:89) — 문제 '에르고딕인 확률의 상수배 아래에 있는 확률'의 1번과 같은 발상(에르고딕인 확률에 견주어 절대연속이고 보존되는 확률은 그 확률과 같다)"
  - ref: ryzhikov-ergodic-transformations
    loc: "10절 Compact factors, Kronecker algebra, 성질 1 (p.28) — 문제 '한 걸음마다 부호가 바뀌는 단순함수'의 1번과 같은 발상(고유함수의 절댓값은 상수이다)"
added: 2026-12-29
---

:::exercise[좌표를 맞바꾸고 한 좌표를 줄이는 사상의 평균]
$\mathbb{R}^3$에 [[standard-inner-product|표준 내적]]을 주고 $U(x_1, x_2, x_3) = (x_2, x_1, \tfrac{1}{2} x_3)$이라 하자. $M = \{x : Ux = x\}$이다.

1. $\lVert Ux \rVert \le \lVert x \rVert$임을 보이고, $M$과 $\operatorname{proj}_M$을 구하여라.
2. $f = (f_1, f_2, f_3)$에 대하여 $\operatorname{Av}_n f$를 구하고
   $$
   \begin{aligned}
   &\lVert \operatorname{Av}_n f - \operatorname{proj}_M f \rVert^2 \\
   &\ = \varepsilon_n \frac{(f_1 - f_2)^2}{2n^2} \\
   &\quad + \frac{4(1 - 2^{-n})^2 f_3^2}{n^2}
   \end{aligned}
   $$
   임을 보여라. 여기서 $\varepsilon_n$은 $n$이 홀수이면 $1$, 짝수이면 $0$이다.
3. $f = (1, -1, 1)$을 $x - Ux$의 꼴로 쓰고, [[von-neumann-ergodic-theorem|폰 노이만의 평균 에르고딕 정리]]의 (3)이 주는 어림을 2번의 값과 견주어라.
:::

:::solution
**1.** $\lVert Ux \rVert^2 = x_2^2 + x_1^2 + \tfrac{1}{4} x_3^2 \le \lVert x \rVert^2$이다. $Ux = x$인 것은 $x_1 = x_2$이고 $x_3 = 0$인 것과 같으므로 $M = \{(a, a, 0) : a \in \mathbb{R}\}$이다.
$$
\operatorname{proj}_M f = \Bigl(\frac{f_1 + f_2}{2},\ \frac{f_1 + f_2}{2},\ 0\Bigr)
$$
이다. 실제로 이것은 $M$의 원소이고, $f$에서 이것을 뺀 $\bigl(\tfrac{f_1 - f_2}{2}, -\tfrac{f_1 - f_2}{2}, f_3\bigr)$은 모든 $(a, a, 0)$과 직교한다.

**2.** $U^k f$는 $k$가 짝수이면 $(f_1, f_2, 2^{-k} f_3)$, 홀수이면 $(f_2, f_1, 2^{-k} f_3)$이다. $0 \le k \le n - 1$인 짝수 $k$는 $n$이 짝수이면 $\tfrac{n}{2}$개, 홀수이면 $\tfrac{n+1}{2}$개이다. 따라서 $n$이 짝수이면 $\operatorname{Av}_n f$의 처음 두 성분은 모두 $\tfrac{f_1 + f_2}{2}$이다. $n$이 홀수이면 첫째 성분은
$$
\begin{aligned}
&\frac{(n+1) f_1 + (n-1) f_2}{2n} \\
&\ = \frac{f_1 + f_2}{2} + \frac{f_1 - f_2}{2n}
\end{aligned}
$$
이고, 둘째 성분은 $f_1$과 $f_2$를 바꾼 것이다. 셋째 성분은 언제나 $\tfrac{f_3}{n} \sum_{k=0}^{n-1} 2^{-k} = \tfrac{2(1 - 2^{-n})}{n} f_3$이다. $\operatorname{proj}_M f$를 빼고 제곱해서 더하면, $n$이 홀수일 때 처음 두 성분에서 $2 \cdot \tfrac{(f_1 - f_2)^2}{4n^2} = \tfrac{(f_1 - f_2)^2}{2n^2}$이 나오므로 구하는 식이 된다.

**3.** $x - Ux = (x_1 - x_2,\ x_2 - x_1,\ \tfrac{1}{2} x_3)$이므로 $x = (\tfrac{1}{2}, -\tfrac{1}{2}, 2)$로 두면 $x - Ux = (1, -1, 1)$이다. $\lVert x \rVert^2 = \tfrac{1}{4} + \tfrac{1}{4} + 4 = \tfrac{9}{2}$이므로 정리의 어림은
$$
\lVert \operatorname{Av}_n f \rVert \le \frac{2}{n} \cdot \frac{3}{\sqrt{2}} = \frac{\sqrt{18}}{n}
$$
이다. 2번에서는 $\operatorname{proj}_M f = 0$이고 $\lVert \operatorname{Av}_n f \rVert^2 = \tfrac{2\varepsilon_n + 4(1 - 2^{-n})^2}{n^2} < \tfrac{6}{n^2}$이다. 어림의 상수는 줄일 수 있지만, $\tfrac{1}{n}$이라는 빠르기는 맞다. $n\,\lVert \operatorname{Av}_n f \rVert$가 $0$으로 수렴하지 않기 때문이다.
:::

:::exercise[전단사가 아닌 함수가 보존하는 확률 모두 찾기]
$X = \{1, 2, 3, 4, 5, 6\}$이고 $T$는
$$
\begin{gathered}
1 \to 2 \to 3 \to 1, \\
4 \to 3, \quad 5 \to 6, \quad 6 \to 6
\end{gathered}
$$
으로 정한 함수이다.

1. $T$가 보측변환이 되는 $\mathscr{P}(X)$ 위의 확률을 모두 구하여라.
2. 그 가운데 $T$가 에르고딕인 것을 모두 구하고, 나머지를 그것들로 나타내어라.
3. 1번의 확률 $P$와 $B = \{1, 6\}$에 대하여 $\tfrac{1}{n} \sum_{k=0}^{n-1} P(B \cap T^{-k}(B))$의 극한을 구하고, 이것이 $P(B)^2$과 같은 것은 언제인지 말하여라.
:::

:::solution
**1.** 점 $x$의 확률을 $m(x)$라 하자. [[measure-preserving-map-examples|보측변환의 예]]의 (3)의 (i)에 의해 조건은 모든 $x$에서 $m(x) = \sum_{y \in T^{-1}(\{x\})} m(y)$인 것이다. 곧
$$
\begin{gathered}
m(1) = m(3), \quad m(2) = m(1), \\
m(3) = m(2) + m(4), \\
m(4) = 0, \quad m(5) = 0, \\
m(6) = m(5) + m(6)
\end{gathered}
$$
이다. 따라서 확률은 차례로 $(a, a, a, 0, 0, b)$이고 $a, b \ge 0$, $3a + b = 1$이다. 거꾸로 이런 확률은 모두 여섯 식을 만족한다. 이 확률을 $P_a$라 하자. $0 \le a \le \tfrac{1}{3}$이고 $b = 1 - 3a$이다.

**2.** [[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (ii)에 의해, $T$가 에르고딕인 것은 확률이 양수인 점 전체의 집합 $Y$가 한 점의 궤도인 것과 같다. $a = \tfrac{1}{3}$이면 $Y = \{1, 2, 3\}$은 $1$의 궤도이고, $a = 0$이면 $Y = \{6\}$은 $6$의 궤도이다. $0 < a < \tfrac{1}{3}$이면 $Y = \{1, 2, 3, 6\}$인데, $6$의 궤도는 $\{6\}$이고 $1, 2, 3$의 궤도는 $\{1, 2, 3\}$이므로 에르고딕이 아니다. 에르고딕인 것은 $P_{1/3}$과 $P_0$ 둘이고, 모든 $P_a$는
$$
P_a = 3a\,P_{1/3} + (1 - 3a)\,P_0
$$
이다.

**3.** $6$은 언제나 $6$에 머물고, $1$은 $3 \mid k$일 때에만 $T^k(1) \in B$이다. 따라서 $P_a(B \cap T^{-k}(B))$는 $3 \mid k$이면 $a + b$, 아니면 $b$이고, 평균의 극한은 $\tfrac{a}{3} + b$이다. $b = 1 - 3a$를 넣으면
$$
\begin{aligned}
&\frac{a}{3} + b - (a + b)^2 \\
&\ = 1 - \frac{8a}{3} - (1 - 2a)^2 \\
&\ = 4a \Bigl(\frac{1}{3} - a\Bigr)
\end{aligned}
$$
이다. 이것이 $0$인 것은 $a = 0$이거나 $a = \tfrac{1}{3}$일 때, 곧 $T$가 에르고딕일 때뿐이다. 이 예에서는 집합 $B$ 하나가 에르고딕이 아닌 경우를 모두 찾아낸다.
:::

:::exercise[1의 비율이 고르게 퍼져 있는 시프트]
$S = \{1, 2\}$이고, 글자 $1$이 $k$개 있는 길이 $n$인 낱말 $u$에서 $p(u) = \tfrac{k!\,(n-k)!}{(n+1)!}$이라 하자. 단원 1, 2의 연습문제에서 본 대로 $p$는 정상인 일관된 함수이고, $p$가 정하는 확률 $\mu$에서 처음 $n$글자 가운데 $1$이 정확히 $k$개일 확률은 $0 \le k \le n$인 모든 $k$에서 $\tfrac{1}{n+1}$이다. $T = \operatorname{shift}$, $A = [1]$이라 하자.

1. 모든 자연수 $k$에서 $\mu(A \cap T^{-k}(A)) = \tfrac{1}{3}$임을 보이고, $T$가 에르고딕이 아님을 보여라.
2. 모든 자연수 $n$에서
   $$
   \Bigl\lVert \operatorname{Av}_n \chi_A - \tfrac{1}{2} \Bigr\rVert_2^2 = \frac{1}{12} + \frac{1}{6n}
   $$
   임을 보여라.
3. $B \in \mathcal{C}_S$이고 $T^{-1}(B) = B$이면 $\mu(B)$는 무엇인가? 이것은 1번과 어긋나는가?
:::

:::solution
**1.** $A \cap T^{-k}(A)$는 $x_1 = x_{k+1} = 1$인 열의 집합이므로, 그 확률은 길이 $k - 1$인 모든 낱말 $v$에 걸친 $p(1v1)$의 합이다. $p$는 글자의 개수만으로 정해지므로 $p(1v1) = p(11v)$이다. [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (i)에 의해 합은 $p(11) = \tfrac{2!\,0!}{3!} = \tfrac{1}{3}$이다. $k = 0$에서의 값은 $\mu(A) = \tfrac{1}{2}$이므로 $\tfrac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(A)) = \tfrac{1}{3} + \tfrac{1}{6n}$이고, 이것은 $\tfrac{1}{3}$로 수렴한다. $\mu(A)^2 = \tfrac{1}{4}$이므로 $T$는 에르고딕이 아니다.

**2.** $\operatorname{Av}_n \chi_A(x)$는 처음 $n$글자 가운데 $1$의 비율이다. 따라서 $0 \le k \le n$인 $k$마다 값 $\tfrac{k}{n}$을 확률 $\tfrac{1}{n+1}$로 갖는다. $\sum_{k=0}^{n} k = \tfrac{n(n+1)}{2}$, $\sum_{k=0}^{n} k^2 = \tfrac{n(n+1)(2n+1)}{6}$이므로([[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (1), (2))
$$
\begin{aligned}
&\frac{1}{n+1} \sum_{k=0}^{n} \Bigl(\frac{k}{n} - \frac{1}{2}\Bigr)^2 \\
&\ = \frac{2n+1}{6n} - \frac{1}{2} + \frac{1}{4} \\
&\ = \frac{1}{12} + \frac{1}{6n}
\end{aligned}
$$
이다. $n = 1$이면 $\tfrac{1}{4}$이고, 이것은 $\chi_A - \tfrac{1}{2}$의 값이 늘 $\pm\tfrac{1}{2}$인 것과 맞는다. $n$이 아무리 커도 값이 $\tfrac{1}{12}$보다 크므로, 시간 평균은 상수 $\tfrac{1}{2}$에 가까워지지 않는다.

**3.** [[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (4)의 (i)에 의해 $B = \emptyset$이거나 $B = S^{\mathbb{N}}$이므로 $\mu(B)$는 $0$이거나 $1$이다. 어긋나지 않는다. [[ergodic-map|에르고딕 보측변환]]의 (4)의 (iii)은 에르고딕이면 이런 $B$의 확률이 $0$이거나 $1$이라는 것이고, 그 역을 말하지 않는다. $\mathcal{C}_S$의 원소는 앞 몇 자리로 정해지므로, 끝없이 이어지는 비율을 구별하는 집합이 $\mathcal{C}_S$ 안에 없다.
:::

:::exercise[같은 집합으로 돌아오는 상관의 평균의 아래쪽]
$(X, \mathcal{A}, \mu, T)$가 보측계이고 $A \in \mathcal{A}$라 하자. $T$가 에르고딕이라고 가정하지 않는다. $c_k = \mu(A \cap T^{-k}(A))$로 둔다.

1. $\tfrac{1}{n} \sum_{k=0}^{n-1} c_k$가 수렴하고 그 극한이 $\mu(A)^2$ 이상임을 보여라.
2. $\varepsilon$이 양의 실수이면 $c_k > \mu(A)^2 - \varepsilon$인 자연수 $k$가 무한히 많음을 보여라.
3. $X = \{0, 1, 2, 3, 4\}$에 고른 확률을 주고 $T$를 $0 \to 1 \to 2 \to 3 \to 4 \to 0$으로 정하자. $A = \{0, 1\}$일 때 $c_k$를 모두 구하여, 2번의 "무한히 많다"를 "어떤 번호 뒤의 모든 $k$"로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** [[ergodic-map|에르고딕 보측변환]]의 (1)의 (i), (v)에 의해 $Uf = f \circ T$는 준내적 $\langle \cdot, \cdot \rangle$에서 크기를 지키는 선형사상이고, 구하는 평균은 $\langle \operatorname{Av}_n \chi_A, \chi_A \rangle$이다. $d = \lim_{n \to \infty} \lVert \operatorname{Av}_n \chi_A \rVert_2$로 두면 [[averages-of-a-contraction|노름을 늘리지 않는 선형사상의 평균]]의 (5)의 (ii)에 의해 이 평균은 $d^2$으로 수렴한다. 또 [[measure-preserving-map|보측변환]]의 (6)의 (iii)과 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (3)의 (iv)에 의해
$$
\begin{aligned}
\mu(A) &= \int \operatorname{Av}_n \chi_A\,d\mu \\
&\le \lVert \operatorname{Av}_n \chi_A \rVert_1 \le \lVert \operatorname{Av}_n \chi_A \rVert_2
\end{aligned}
$$
이다. 극한에서 $d \ge \mu(A) \ge 0$이므로 $d^2 \ge \mu(A)^2$이다.

**2.** 그런 $k$가 유한 개라 하자. 그러면 자연수 $K$가 있어 $K$ 이상인 모든 $k$에서 $c_k \le \mu(A)^2 - \varepsilon$이다. $c_k \le 1$이므로 $n > K$이면
$$
\frac{1}{n} \sum_{k=0}^{n-1} c_k \le \frac{K}{n} + \frac{n - K}{n} \bigl(\mu(A)^2 - \varepsilon\bigr)
$$
이고, 오른쪽은 $\mu(A)^2 - \varepsilon$으로 수렴한다. 그러면 1번의 극한이 $\mu(A)^2 - \varepsilon$ 이하이므로 모순이다.

**3.** $c_k$는 $k$를 $5$로 나눈 나머지로 정해진다. 나머지가 $0$이면 $\tfrac{2}{5}$, $1$이나 $4$이면 $\tfrac{1}{5}$, $2$나 $3$이면 $0$이다. $\mu(A)^2 = \tfrac{4}{25}$이고, 나머지가 $2$나 $3$인 $k$는 끝없이 나오면서 $c_k = 0$이다. $\varepsilon = \tfrac{1}{25}$이면 이런 $k$에서 부등식이 깨진다. 한편 평균의 극한은 $\tfrac{1}{5}\bigl(\tfrac{2}{5} + \tfrac{1}{5} + 0 + 0 + \tfrac{1}{5}\bigr) = \tfrac{4}{25}$로 1번의 아래 끝과 정확히 같다.
:::

:::exercise[귀환 시각이 두 값뿐인 집합]
$(X, \mathcal{A}, \mu, T)$가 보측계이고 $T$가 에르고딕이며 $A \in \mathcal{A}$, $\mu(A) > 0$이라 하자. $a < b$인 자연수 $a$, $b$가 있어 $\mu$-거의 모든 $x$에서, $x \in A$이면 $\operatorname{ret}_A(x)$가 $a$이거나 $b$라 하자.

1. $\mu(\{x \in A : \operatorname{ret}_A(x) = a\})$와 $\mu(\{x \in A : \operatorname{ret}_A(x) = b\})$를 $a$, $b$, $\mu(A)$로 나타내고, $\tfrac{1}{b} \le \mu(A) \le \tfrac{1}{a}$임을 보여라.
2. 일곱 점 $\{0, 1, \dots, 6\}$에 고른 확률을 주고 $T$를 $0 \to 1 \to \cdots \to 6 \to 0$으로 정하자. $A = \{0, 3\}$에서 1번의 식을 확인하여라.
3. $T$가 에르고딕이라는 가정을 빼면 1번의 식이 성립하지 않을 수 있음을 예로 보여라.
:::

:::solution
**1.** $E_a = \{x \in A : \operatorname{ret}_A(x) = a\}$, $E_b = \{x \in A : \operatorname{ret}_A(x) = b\}$로 두자. [[return-time-formula|귀환 시각의 합 공식]]의 (1)에 의해 둘 다 $\mathcal{A}$의 원소이고 서로소이다. $A - (E_a \cup E_b)$는 $\mathcal{A}$의 원소인 $\mu$-영집합이므로 확률이 $0$이다. 그러므로 $\mu$-거의 모든 $x$에서 $\operatorname{ret}_A^{\circ}(x) = a \chi_{E_a}(x) + b \chi_{E_b}(x)$이다. [[kac-lemma|카츠의 보조정리]]의 (3)과 함께
$$
\begin{aligned}
\mu(E_a) + \mu(E_b) &= \mu(A), \\
a\,\mu(E_a) + b\,\mu(E_b) &= 1
\end{aligned}
$$
이다. 풀면
$$
\begin{aligned}
\mu(E_a) &= \frac{b\,\mu(A) - 1}{b - a}, \\
\mu(E_b) &= \frac{1 - a\,\mu(A)}{b - a}
\end{aligned}
$$
이다. 두 값이 $0$ 이상이므로 $\tfrac{1}{b} \le \mu(A) \le \tfrac{1}{a}$이다.

**2.** 일곱 점 전체가 한 점의 궤도이므로 $T$는 에르고딕이다([[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (iii)). $0$은 $3$걸음 만에, $3$은 $4$걸음 만에 $A$로 돌아오므로 $a = 3$, $b = 4$이다. $\mu(A) = \tfrac{2}{7}$이고, 1번의 식은 $\mu(E_3) = 4 \cdot \tfrac{2}{7} - 1 = \tfrac{1}{7}$, $\mu(E_4) = 1 - 3 \cdot \tfrac{2}{7} = \tfrac{1}{7}$이다. 두 집합이 $\{0\}$과 $\{3\}$이므로 맞는다.

**3.** 여섯 점 $\{0, 1, \dots, 5\}$에 고른 확률을 주고 $T$를 $0 \to 1 \to 0$, $2 \to 3 \to 4 \to 2$, $5 \to 5$로 정하자. $T$는 전단사이므로 보측변환이다. $A = \{0, 2\}$의 귀환 시각은 $0$에서 $2$, $2$에서 $3$이다. $\mu(A) = \tfrac{1}{3}$이므로 1번의 식은 $\mu(E_2) = 3 \cdot \tfrac{1}{3} - 1 = 0$을 주지만, 실제로는 $\mu(E_2) = \tfrac{1}{6}$이다. $A$에 한 번도 들르지 않는 점 $5$ 때문에 귀환 시각의 적분이 $1$이 아니라 $\tfrac{5}{6}$이다.
:::

:::exercise[한 걸음마다 부호가 바뀌는 단순함수]
$(X, \mathcal{A}, \mu, T)$가 보측계이고 $T$가 에르고딕이라 하자. 단순함수 $g$가 $\mu(\{g \ne 0\}) > 0$이고 $\mu$-거의 모든 $x$에서 $g(T(x)) = -g(x)$라 하자.

1. 양의 실수 $c$가 있어 $\mu(\{g = c\}) = \mu(\{g = -c\}) = \tfrac{1}{2}$임을 보여라.
2. $T^2$은 에르고딕이 아님을 보여라.
3. $\mathcal{A}$가 σ-대수라 하자. $T$가 에르고딕이고 $T^2$이 에르고딕이 아니면 위와 같은 단순함수 $g$가 있음을 보여라.
:::

:::solution
**1.** $\mu$-거의 모든 $x$에서 $|g|(T(x)) = |g|(x)$이므로, [[ergodic-map|에르고딕 보측변환]]의 (4)의 (ii)에 의해 $c = \int |g|\,d\mu$로 두면 $\mu$-거의 모든 $x$에서 $|g(x)| = c$이다. $\mu(\{g \ne 0\}) > 0$이므로 $c = \lVert g \rVert_1 > 0$이다. 따라서 $\mu(\{g = c\}) + \mu(\{g = -c\}) = 1$이다. 또 $T$가 보측변환이므로
$$
\int g\,d\mu = \int g \circ T\,d\mu = -\int g\,d\mu
$$
이고 $\int g\,d\mu = 0$이다. 이것은 $c\,\mu(\{g = c\}) - c\,\mu(\{g = -c\}) = 0$이라는 뜻이므로 두 확률은 같고, 저마다 $\tfrac{1}{2}$이다.

**2.** [[measure-preserving-map|보측변환]]의 (4)의 (iii)에 의해 $\mu$-거의 모든 $x$에서 $g(T(x)) = -g(x)$와 $g(T^2(x)) = -g(T(x))$가 함께 성립하므로 $g(T^2(x)) = g(x)$이다. $T^2$이 에르고딕이라면 에르고딕 보측변환의 (4)의 (ii)에 의해 $\mu$-거의 모든 $x$에서 $g(x) = \int g\,d\mu = 0$이어야 한다. 이것은 $\mu(\{g \ne 0\}) > 0$과 모순이다.

**3.** [[invariant-sets-of-an-ergodic-map|σ-대수에서의 불변집합과 에르고딕성]]의 (3)을 보측변환 $T^2$에 쓰면, $T^{-2}(A) = A$이고 $0 < \mu(A) < 1$인 $A \in \mathcal{A}$가 있다. $g = \chi_A - \chi_{T^{-1}(A)}$로 두자. 모든 점에서
$$
\begin{aligned}
g \circ T &= \chi_{T^{-1}(A)} - \chi_{T^{-2}(A)} \\
&= \chi_{T^{-1}(A)} - \chi_A = -g
\end{aligned}
$$
이다. $\{g \ne 0\} = (A - T^{-1}(A)) \cup (T^{-1}(A) - A)$이다. 이 집합의 확률이 $0$이라면 에르고딕 보측변환의 (4)의 (iii)에 의해 $\mu(A)$가 $0$이거나 $1$이 되어 모순이다. 따라서 $\mu(\{g \ne 0\}) > 0$이다. 이때 1번에 의해 $g$의 값은 $\mu$-거의 어디서나 $1$이거나 $-1$이고, $\mu(A) = \mu(\{g = 1\}) = \tfrac{1}{2}$이다.
:::

:::exercise[에르고딕인 확률의 상수배 아래에 있는 확률]
$(X, \mathcal{A}, \mu)$와 $(X, \mathcal{A}, \nu)$가 집합대수 확률공간이고, $T : X \to X$가 둘 모두의 보측변환이라 하자. 실수 $C$가 있어 모든 $A \in \mathcal{A}$에서 $\nu(A) \le C\,\mu(A)$라 하자.

1. $T$가 $(X, \mathcal{A}, \mu)$에서 에르고딕이면 $\nu = \mu$임을 보여라.
2. $T$가 $(X, \mathcal{A}, \mu)$에서 에르고딕이고 $\nu(A) \le C\,\mu(A)$라는 가정이 없으면 1번이 성립하지 않을 수 있음을 예로 보여라.
3. $T^{-1}(D) = D$이고 $0 < \mu(D) < 1$인 $D \in \mathcal{A}$가 있으면, 부등식을 만족하면서 $\mu$와 다른 $\nu$가 있음을 보여라.
:::

:::solution
**1.** $w$가 값이 $0$ 이상인 단순함수이면
$$
\begin{aligned}
\int w\,d\nu &= \sum_{c \in w(X)} c\,\nu(\{w = c\}) \\
&\le C \int w\,d\mu
\end{aligned}
$$
이다. $B \in \mathcal{A}$를 잡고 $w_n = |\operatorname{Av}_n \chi_B - \mu(B)|$로 두자. $\operatorname{Av}_n \chi_B$는 확률과 관계없이 $T$와 $B$만으로 정해지는 단순함수이다. $T$는 $\nu$도 보존하므로 [[measure-preserving-map|보측변환]]의 (6)의 (iii)에 의해 $\int \operatorname{Av}_n \chi_B\,d\nu = \nu(B)$이다. 따라서 모든 $n$에서
$$
\begin{aligned}
&|\nu(B) - \mu(B)| \\
&\ = \Bigl| \int \bigl(\operatorname{Av}_n \chi_B - \mu(B)\bigr)\,d\nu \Bigr| \\
&\ \le \int w_n\,d\nu \le C \int w_n\,d\mu
\end{aligned}
$$
이다. $T$가 $\mu$에 대하여 에르고딕이므로 [[ergodic-map|에르고딕 보측변환]]의 (2)의 (d)에 의해 오른쪽은 $n$이 커질 때 $0$으로 수렴한다. 왼쪽은 $n$과 관계없으므로 $\nu(B) = \mu(B)$이다.

**2.** $X = \{0, 1\}$, $\mathcal{A} = \mathscr{P}(X)$이고 $T$가 항등함수라 하자. $\mu(\{0\}) = 1$, $\mu(\{1\}) = 0$이고 $\nu(\{0\}) = 0$, $\nu(\{1\}) = 1$이면 $T$는 둘 모두의 보측변환이고, $\mu$의 값이 $0$과 $1$뿐이므로 $\mu$에 대하여 에르고딕이다. 그러나 $\nu \ne \mu$이다. 실제로 $\nu(\{1\}) = 1 \le C \cdot 0$인 $C$는 없다.

**3.** $\nu(A) = \tfrac{\mu(A \cap D)}{\mu(D)}$로 두자. $\nu(X) = 1$이고, 서로소인 집합열과 $D$의 교집합도 서로소이므로 $\nu$는 (SP2)를 만족한다. 곧 $\nu$는 $\mathcal{A}$ 위의 확률이다. $T^{-1}(D) = D$이므로
$$
\begin{aligned}
\mu(T^{-1}(A) \cap D) &= \mu(T^{-1}(A \cap D)) \\
&= \mu(A \cap D)
\end{aligned}
$$
이고 $T$는 $\nu$를 보존한다. $C = \tfrac{1}{\mu(D)}$이면 $\nu(A) \le C\,\mu(A)$이다. 그런데 $\nu(D) = 1 \ne \mu(D)$이다.
:::
