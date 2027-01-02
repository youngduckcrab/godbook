---
written_by: Claude
status: reviewed
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Exercise 6.7, p. 103 — 문제 '기하분포를 따르는 독립인 열은 얼마나 크게 자라는가'와 같은 발상(독립인 확률변수의 꼬리 확률을 번호의 거듭제곱과 견주어 두 보렐–칸텔리 보조정리로 커지는 빠르기를 정한다). 출처는 꼬리가 x^{−5} 인 확률변수의 로그를 ln n 으로 나눈 상극한을 묻는다"
added: 2027-01-02
---

:::exercise[3, 4, 6으로 나눈 나머지]
$\Omega = \{1, 2, \dots, 12\}$의 각 점에 확률 $1/12$을 주고, $\omega$를 $3$, $4$, $6$으로 나눈 나머지를 차례로 $X(\omega)$, $Y(\omega)$, $Z(\omega)$라 하자.

1. $X$와 $Y$가 독립임을 보이고 $P(X \le 1,\ Y \le 2)$를 구하여라.
2. $\sigma(X)$와 $\sigma(X, Y)$의 원소는 각각 몇 개인가?
3. $\operatorname{Cov}(X, Z)$를 구하고, $X$와 $Z$가 독립이 아님을 보여라.
:::

:::solution
[[probability-space|확률공간과 확률변수]]의 (2)에 의해 $(\Omega, \mathscr{P}(\Omega), P)$는 확률공간이고 모든 실숫값 함수가 확률변수이다.

**1.** $\omega = 1, 2, \dots, 12$에서 $(X(\omega), Y(\omega))$는 차례로
$$
\begin{aligned}
&(1,1),\ (2,2),\ (0,3),\ (1,0), \\
&(2,1),\ (0,2),\ (1,3),\ (2,0), \\
&(0,1),\ (1,2),\ (2,3),\ (0,0)
\end{aligned}
$$
이다. 열두 쌍이 모두 다르므로, $x \in \{0, 1, 2\}$와 $y \in \{0, 1, 2, 3\}$의 쌍마다 그 값을 갖는 점이 꼭 하나 있다. 따라서 $P(X = x, Y = y) = 1/12$이고, 더하면 $P(X = x) = 4/12$, $P(Y = y) = 3/12$이다. $1/12 = (1/3)(1/4)$이고, $x$나 $y$가 그 밖의 실수이면 두 쪽이 모두 $0$이므로, $X$와 $Y$는 이산 확률의 뜻으로 서로 독립이다. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (7)에 의해 독립이다. 그러므로 그 항목의 (3)의 (c)에 의해
$$
\begin{aligned}
&P(X \le 1,\ Y \le 2) \\
&\quad = P(X \le 1)\,P(Y \le 2) \\
&\quad = \frac{2}{3} \cdot \frac{3}{4} = \frac{1}{2}
\end{aligned}
$$
이다.

**2.** $D_x = \{X = x\}$($x = 0, 1, 2$)로 두자. 서로소인 이 세 집합 가운데 몇 개를(없어도 된다) 골라 합친 집합 전체는 여집합과 가산 합집합에 닫혀 있으므로 σ-대수이고, $\{X \le c\}$는 모두 그 원소이다. 거꾸로 $D_0 = \{X \le 0\}$, $D_1 = \{X \le 1\} - \{X \le 0\}$, $D_2 = \{X \le 2\} - \{X \le 1\}$은 $\sigma(X)$의 원소이다. 그러므로 $\sigma(X)$는 바로 이 σ-대수이고 원소는 $2^3 = 8$개이다.

같은 까닭으로 $\{X = x\}$와 $\{Y = y\}$는 $\sigma(X, Y)$의 원소이고, 교집합 $\{X = x, Y = y\}$도 그렇다. 1에서 본 대로 이 교집합은 한 점 집합이고 모든 점이 그렇게 나온다. 따라서 $\sigma(X, Y) = \mathscr{P}(\Omega)$이고 원소는 $2^{12} = 4096$개이다.

**3.** $Z$는 $0, 1, \dots, 5$를 각각 확률 $1/6$로 갖고, $3$이 $6$의 약수이므로 $X$는 $Z$를 $3$으로 나눈 나머지이다. 따라서 $\mathbb{E}(X) = 1$, $\mathbb{E}(Z) = 5/2$이고
$$
\begin{aligned}
&\mathbb{E}(XZ) \\
&\quad = \frac{0 + 1 + 4 + 0 + 4 + 10}{6} = \frac{19}{6}
\end{aligned}
$$
이다. 확률공간과 확률변수의 (5)의 (ii)에 의해 $\operatorname{Cov}(X, Z) = 19/6 - 5/2 = 2/3$이다. 두 확률변수는 유계여서 분산이 있으므로, 독립이면 [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (4)의 (i)에 의해 공분산이 $0$이어야 한다. 그러므로 $X$와 $Z$는 독립이 아니다.
:::

:::exercise[한 사건과 독립인 사건을 모두 모으면]
$(\Omega, \mathcal{F}, P)$가 확률공간이고 $A$가 사건이라 하자.
$$
\begin{aligned}
&\mathcal{L}_A = \{B \in \mathcal{F} : \\
&\quad P(A \cap B) = P(A)\,P(B)\}
\end{aligned}
$$
로 둔다.

1. $\mathcal{L}_A$가 λ-계임을 보여라.
2. $P(A)$가 $0$이거나 $1$이면 $\mathcal{L}_A = \mathcal{F}$임을 보여라.
3. $\Omega = \{1, 2, 3, 4\}$의 각 점에 확률 $1/4$을 주고 $A = \{1, 2\}$라 할 때 $\mathcal{L}_A$의 원소를 모두 적고, $\mathcal{L}_A$가 σ-대수인지 말하여라.
:::

:::solution
**1.** [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 세 조건을 본다.

- (λ1) $P(A \cap \Omega) = P(A) = P(A)\,P(\Omega)$이다.
- (λ2) $B \in \mathcal{L}_A$이면 [[measure|측도와 측도공간]]의 (2)의 (i)에 의해
  $$
  \begin{aligned}
  &P(A \cap (\Omega - B)) \\
  &\quad = P(A) - P(A \cap B) \\
  &\quad = P(A)\,(1 - P(B)) \\
  &\quad = P(A)\,P(\Omega - B)
  \end{aligned}
  $$
  이다.
- (λ3) $(B_n)$이 $\mathcal{L}_A$의 원소로 된 서로소인 열이면 $(A \cap B_n)$도 서로소이다. 측도의 가산 가법성에 의해
  $$
  \begin{aligned}
  &P\Bigl(A \cap \bigcup_{n=1}^{\infty} B_n\Bigr) \\
  &\quad = \sum_{n=1}^{\infty} P(A)\,P(B_n) \\
  &\quad = P(A)\,P\Bigl(\bigcup_{n=1}^{\infty} B_n\Bigr)
  \end{aligned}
  $$
  이다.

**2.** $B \in \mathcal{F}$라 하자. $P(A) = 0$이면 $A \cap B \subseteq A$이므로 $P(A \cap B) = 0 = P(A)\,P(B)$이다. $P(A) = 1$이면 $P(\Omega - A) = 0$이므로 방금 본 것에 의해 $B \in \mathcal{L}_{\Omega - A}$이고, 1의 (λ2)의 계산에서 $A$와 $B$의 구실을 바꾸면 $P(A \cap B) = P(B) - P((\Omega - A) \cap B) = P(B) = P(A)\,P(B)$이다.

**3.** $B$의 원소의 개수를 $|B|$로 쓰면 조건은 $|A \cap B|/4 = (1/2)(|B|/4)$, 곧 $2|A \cap B| = |B|$이다. $B$가 $\{1, 2\}$의 원소와 $\{3, 4\}$의 원소를 같은 개수만큼 가져야 한다는 뜻이다. 그러므로
$$
\begin{aligned}
&\mathcal{L}_A = \{\emptyset,\ \{1, 3\},\ \{1, 4\}, \\
&\qquad \{2, 3\},\ \{2, 4\},\ \Omega\}
\end{aligned}
$$
이다. $\{1, 3\} \cap \{1, 4\} = \{1\}$은 원소가 아니므로 π-계가 아니고, π-λ 정리와 유한 측도의 유일성의 (1)의 (iii)에 의해 σ-대수가 아니다. $A$가 $\{1, 3\}$과도 $\{1, 4\}$와도 독립이지만 그 둘의 교집합과는 독립이 아니다.
:::

:::exercise[독립인 두 확률변수의 값이 꼭 같을 확률]
$X$와 $Y$가 같은 확률공간 위의 독립인 확률변수라 하자.

1. 분포함수 $F_X$가 연속이고 $N$이 $2$ 이상인 자연수이면, $1 \le i \le N - 1$인 모든 $i$에서 $F_X(t_i) = i/N$인 실수 $t_1 < t_2 < \dots < t_{N-1}$이 있음을 보여라.
2. $F_X$가 연속이면 $P(X = Y) = 0$임을 보여라. $Y$의 분포에는 아무 가정도 하지 않는다.
3. $X$와 $Y$가 같은 분포를 가지면, $P(X = Y) = 0$인 것은 정확히 $F_X$가 연속일 때임을 보여라.
4. 2에서 독립이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (ii)와 (i)에 의해 $F_X$는 분포함수이고 $-\infty$에서 $0$으로, $\infty$에서 $1$로 수렴한다. 그러므로 $F_X(a) < 1/N$이고 $F_X(b) > (N - 1)/N$인 실수 $a$, $b$가 있다. $F_X$는 단조증가이므로 $a < b$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)에 의해 $i$마다 $F_X(t_i) = i/N$인 $t_i \in (a, b)$가 있다(유한 개의 $i$에서만 고른다). $F_X(t_i) < F_X(t_{i+1})$이고 $F_X$가 단조증가이므로 $t_i < t_{i+1}$이다.

**2.** $N \ge 2$를 잡고 1의 수들로 $\mathbb{R}$을 $N$개의 서로소인 보렐 집합
$$
\begin{aligned}
&I_1 = \{t : t \le t_1\}, \\
&I_i = \{t : t_{i-1} < t \le t_i\} \\
&\qquad (2 \le i \le N - 1), \\
&I_N = \{t : t > t_{N-1}\}
\end{aligned}
$$
으로 나눈다. 분포의 (3)의 (ii)에 의해 모든 $i$에서 $P(X \in I_i) = 1/N$이다.

$X(\omega) = Y(\omega)$이면 두 값이 같은 $I_i$에 든다. $\{X = Y\}$는 [[measurable-function|가측함수]]의 (7)에 의해 사건이다. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)의 (b)를 쓰면
$$
\begin{aligned}
&P(X = Y) \\
&\quad \le \sum_{i=1}^{N} P(X \in I_i,\ Y \in I_i) \\
&\quad = \sum_{i=1}^{N} \frac{1}{N}\,P(Y \in I_i) = \frac{1}{N}
\end{aligned}
$$
이다. 마지막 등호는 $I_1, \dots, I_N$이 $\mathbb{R}$을 나누기 때문이다. $N$은 얼마든지 클 수 있으므로 $P(X = Y) = 0$이다.

**3.** $F_X$가 연속이면 2이다. $F_X$가 어느 실수 $c$에서 연속이 아니라고 하자. 분포의 (3)의 (iii)에 의해 $p = P(X = c) > 0$이고, 분포가 같으므로 $P(Y = c) = p$이다. 독립이므로
$$
\begin{aligned}
&P(X = Y) \\
&\quad \ge P(X = c,\ Y = c) = p^2 > 0
\end{aligned}
$$
이다.

**4.** $F_X$가 연속인 확률변수 $X$가 주어져 있을 때 $Y = X$로 두면 $P(X = Y) = 1$이다. 2의 증명에서는 $P(X \in I_i, Y \in I_i) = P(X \in I_i)$가 되어 합이 $1$이다.
:::

:::exercise[독립인 열이 유계일 확률]
$(X_n)$이 독립인 확률변수열이라 하자.

1. 어떤 실수 $K$에서 $\sum_{n=1}^{\infty} P(|X_n| > K) < \infty$이면 거의 확실히 실수열 $(X_n(\omega))$가 유계이고, 그런 실수 $K$가 없으면 거의 확실히 유계가 아님을 보여라.
2. 모든 $n$에서 $X_n$의 값이 $0$이거나 $n$이고 $P(X_n = n) = p_n$이라 하자. $(X_n)$이 거의 확실히 유계일 조건을 $(p_n)$으로 적어라.
3. 독립이라는 가정을 빼면 $(X_n)$이 유계일 확률이 $0$도 $1$도 아닐 수 있음을 보여라.
:::

:::solution
**1.** 자연수 $K$마다 $E_K = \limsup_{n \to \infty} \{|X_n| > K\}$로 두자. 이것은 $|X_n(\omega)| > K$인 $n$이 끝없이 많은 $\omega$ 전체이다. $(X_n(\omega))$가 유계인 것은 정확히 $\omega \notin E_K$인 자연수 $K$가 있을 때이다. 유계이면 한도보다 큰 $K$를 쓰면 되고, $\omega \notin E_K$이면 유한 개의 항만 절댓값이 $K$를 넘으므로 유계이다.

*그런 실수가 있을 때.* 그 실수 이상인 자연수 $K$를 잡으면 $P(|X_n| > K)$의 합도 유한하다. [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)의 (i)에 의해 $P(E_K) = 0$이고, $E_K$ 밖에서는 유계이다.

*그런 실수가 없을 때.* 자연수 $K$를 잡자. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (i)에 의해 $\{|X_n| > K\} \in \sigma(X_n)$이므로, (1)에 의해 사건열 $(\{|X_n| > K\})_n$은 독립이고 쌍마다 독립이다. 확률의 합이 $\infty$이므로 [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]의 (3)에 의해 $P(E_K) = 1$이다. [[probability-space|확률공간과 확률변수]]의 (1)의 (ii)에 의해 $\bigcap_{K=1}^{\infty} E_K$의 확률도 $1$이고, 이 사건에서는 유계가 아니다.

**2.** $K \ge 0$이면 $n > K$인 모든 $n$에서 $P(|X_n| > K) = p_n$이고, $K < 0$이면 모든 $n$에서 $P(|X_n| > K) = 1$이다. 그러므로 1의 $K$가 있는 것은 정확히 $\sum_{n=1}^{\infty} p_n < \infty$일 때이다. 이때 거의 확실히 유계이고, 합이 $\infty$이면 거의 확실히 유계가 아니다.

**3.** 공정한 동전 하나의 확률공간 $\Omega = \{0, 1\}$에서 $X_n(\omega) = n\omega$라 하자. $\omega = 0$이면 모든 항이 $0$이어서 유계이고, $\omega = 1$이면 $X_n = n$이어서 유계가 아니다. 유계일 확률은 $1/2$이다. 1에 의해 이 열은 독립이 아니다.
:::

:::exercise[생성하는 모든 사건에서 일정한 몫을 차지하는 사건]
$(\Omega, \mathcal{F}, P)$가 확률공간, $\mathcal{A} \subseteq \mathcal{F}$가 $\Omega$ 위의 집합대수, $E \in \sigma(\mathcal{A})$라 하자.

1. 양의 실수 $c$가 있어 모든 $A \in \mathcal{A}$에서 $P(E \cap A) \ge c\,P(A)$이면 $P(E) = 1$임을 보여라.
2. 모든 $A \in \mathcal{A}$에서 $P(E \cap A) = P(E)\,P(A)$이면 $P(E)$는 $0$이거나 $1$임을 보여라.
3. 1에서 $E \in \sigma(\mathcal{A})$ 대신 $E \in \mathcal{F}$만 가정하면 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** $E' = \Omega - E$로 두면 $E' \in \sigma(\mathcal{A})$이다. $\varepsilon > 0$을 잡자. [[approximation-by-a-generating-algebra|생성하는 집합대수로 어림하기]]의 (2)에 의해 $P(E' \mathbin{\triangle} A) < \varepsilon$인 $A \in \mathcal{A}$가 있다. $E \cap A = A - E' \subseteq E' \mathbin{\triangle} A$이므로
$$
c\,P(A) \le P(E \cap A) < \varepsilon
$$
이고 $P(A) < \varepsilon/c$이다. 같은 항목의 (1)에 의해
$$
\begin{aligned}
P(E') &\le P(A) + P(E' \mathbin{\triangle} A) \\
&< \frac{\varepsilon}{c} + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수나 되므로 $P(E') = 0$이고 $P(E) = 1$이다.

**2.** $P(E) > 0$이면 $c = P(E)$로 1의 가정이 성립하므로 $P(E) = 1$이다.

**3.** 공정한 동전 하나의 확률공간 $\Omega = \{0, 1\}$에서 $\mathcal{A} = \{\emptyset, \Omega\}$, $E = \{1\}$, $c = 1/2$이라 하자. $A = \emptyset$이면 두 쪽이 $0$이고 $A = \Omega$이면 두 쪽이 $1/2$이므로 부등식이 성립한다. 그러나 $P(E) = 1/2$이다. $\sigma(\mathcal{A}) = \{\emptyset, \Omega\}$이므로 $E \notin \sigma(\mathcal{A})$이다.
:::

:::exercise[기하분포를 따르는 독립인 열은 얼마나 크게 자라는가]
독립인 확률변수열 $(X_n)$이 주어져 있고, 모든 $X_n$의 값은 자연수이며 모든 자연수 $j$에서 $P(X_n = j) = 2^{-j}$이라 하자.

1. $t \ge 1$인 실수 $t$에서
   $$
   \frac{1}{t} \le P(2^{X_n} > t) < \frac{2}{t}
   $$
   임을 보여라.
2. 거의 확실히, $n$번째 항이 $2^{X_n}/n$인 수열은 위로 유계가 아님을 보여라.
3. 거의 확실히 다음이 성립함을 보여라. 모든 실수 $s > 1$에 대하여, $2^{X_n} > n^s$인 $n$은 유한 개이다.
:::

:::solution
**1.** $2^j \le t$인 $0$ 이상인 정수 $j$ 가운데 가장 큰 것을 $j$라 하면 $2^j \le t < 2^{j+1}$이다. $X_n$의 값은 정수이므로 $2^{X_n} > t$인 것은 정확히 $X_n \ge j + 1$일 때이다. 따라서
$$
P(2^{X_n} > t) = \sum_{i=j+1}^{\infty} 2^{-i} = 2^{-j}
$$
이고, $2^j \le t$에서 $2^{-j} \ge 1/t$, $t < 2^{j+1}$에서 $2^{-j} < 2/t$이다.

**2.** 자연수 $C$를 잡자. $n$마다 $\{2^{X_n} > Cn\} \in \sigma(X_n)$이므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (1)에 의해 이 사건열은 독립이다. 1에 의해 확률은 $1/(Cn)$ 이상이고, [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 그 합은 $\infty$이다. [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]의 (3)에 의해 거의 확실히 끝없이 많은 $n$에서 $2^{X_n}/n > C$이다. 이 사건들을 모든 자연수 $C$에 대하여 교집합으로 모으면 [[probability-space|확률공간과 확률변수]]의 (1)의 (ii)에 의해 확률이 여전히 $1$이고, 그 위에서는 수열이 위로 유계가 아니다.

**3.** 자연수 $m$을 잡고 $s_m = 1 + 1/m$으로 두자. $n^{s_m} \ge 1$이므로 1에 의해 $P(2^{X_n} > n^{s_m}) < 2/n^{s_m}$이고, [[p-series|p-급수]]의 (1)에 의해 이 확률들의 합은 유한하다. [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)에 의해, $2^{X_n} > n^{s_m}$인 $n$이 유한 개인 사건 $G_m$의 확률은 $1$이다. $\bigcap_{m=1}^{\infty} G_m$의 확률도 $1$이다.

이 교집합의 점에서 $s > 1$이면 $1/m \le s - 1$인 자연수 $m$을 잡는다. $n^{s_m} \le n^s$이므로 $2^{X_n} > n^s$인 $n$에서는 $2^{X_n} > n^{s_m}$이고, 그런 $n$은 유한 개이다.
:::

:::exercise[둘씩의 겹침만 알 때 끝없이 일어날 확률]
1. $Y$가 $0$ 이상이고 분산이 있는 확률변수이며 $\mathbb{E}(Y) > 0$이고 $0 < \theta < 1$이라 하자. 다음을 보여라.
   $$
   \begin{aligned}
   &P(Y > \theta\,\mathbb{E}(Y)) \\
   &\quad \ge (1 - \theta)^2\,\frac{\mathbb{E}(Y)^2}{\mathbb{E}(Y^2)}
   \end{aligned}
   $$
2. $(A_n)$이 $\sum_{n=1}^{\infty} P(A_n) = \infty$인 사건열이고, 양의 실수 $C$가 있어 $i \ne j$인 모든 $i$, $j$에서 $P(A_i \cap A_j) \le C\,P(A_i)\,P(A_j)$라 하자. 다음을 보여라.
   $$
   P\Bigl(\limsup_{n \to \infty} A_n\Bigr) \ge \frac{1}{C}
   $$
3. $0 < p \le 1$인 실수 $p$마다, 2의 부등식에서 등호가 성립하고 그 값이 $p$인 예를 들어라.
:::

:::solution
**1.** $m = \mathbb{E}(Y)$, $B = \{Y > \theta m\}$으로 두자. $\Omega - B$에서는 $Y \le \theta m$이므로
$$
\begin{aligned}
m &= \mathbb{E}(Y;\,\Omega - B) + \mathbb{E}(Y\chi_B) \\
&\le \theta m + \mathbb{E}(Y\chi_B)
\end{aligned}
$$
이다. [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (5)에 의해 $\mathbb{E}(Y\chi_B) \le \lVert Y \rVert_2\,\lVert \chi_B \rVert_2 = \sqrt{\mathbb{E}(Y^2)}\,\sqrt{P(B)}$이다. 따라서 $0 < (1 - \theta)m \le \sqrt{\mathbb{E}(Y^2)\,P(B)}$이고, 양변을 제곱하여 $\mathbb{E}(Y^2) > 0$으로 나누면 된다.

**2.** $N_n = \sum_{i=1}^{n} \chi_{A_i}$, $m_n = \sum_{i=1}^{n} P(A_i)$라 하면 $\mathbb{E}(N_n) = m_n$이다. $\chi_{A_i}^2 = \chi_{A_i}$이고 $i \ne j$이면 $\chi_{A_i}\chi_{A_j} = \chi_{A_i \cap A_j}$이므로, $N_n^2$을 풀어 기댓값을 잡으면
$$
\begin{aligned}
\mathbb{E}(N_n^2) &= m_n + \sum_{i \ne j} P(A_i \cap A_j) \\
&\le m_n + C\sum_{i \ne j} P(A_i)\,P(A_j) \\
&\le m_n + C m_n^2
\end{aligned}
$$
이다. 합은 $1$ 이상 $n$ 이하인 $i$, $j$에 관한 것이다.

$0 < \theta < 1$과 자연수 $K$를 잡고 $G_K$를 $N_n > K$인 $n$이 있는 $\omega$ 전체라 하자. $m_n$은 한없이 커지므로 어떤 번호부터 $m_n > 0$이고 $\theta m_n \ge K$이다. 그런 $n$에서는 1에 의해
$$
\begin{aligned}
P(G_K) &\ge P(N_n > \theta m_n) \\
&\ge \frac{(1 - \theta)^2 m_n^2}{m_n + C m_n^2} \\
&= \frac{(1 - \theta)^2}{1/m_n + C}
\end{aligned}
$$
이다. $n$을 크게 하면 $P(G_K) \ge (1 - \theta)^2/C$이다. $K$가 커지면 $G_K$는 감소하고, 모든 $G_K$에 드는 것은 끝없이 많은 $A_n$에 든다는 것과 같다. [[properties-of-measures|측도의 연속성]]의 (2)의 (ii)에 의해
$$
P\Bigl(\limsup_{n \to \infty} A_n\Bigr) \ge \frac{(1 - \theta)^2}{C}
$$
이다. $\theta > 0$은 얼마든지 작게 잡을 수 있으므로 왼쪽은 $1/C$ 이상이다.

**3.** 확률이 $p$인 사건 $A$가 있는 확률공간(이를테면 두 점에 확률 $p$와 $1 - p$를 준 것)에서 모든 $n$에 대해 $A_n = A$라 하자. 합은 $\infty$이고, $P(A \cap A) = p = (1/p)\,P(A)\,P(A)$이므로 $C = 1/p$을 쓸 수 있다. $\limsup_{n \to \infty} A_n = A$의 확률은 $p = 1/C$이다.
:::
