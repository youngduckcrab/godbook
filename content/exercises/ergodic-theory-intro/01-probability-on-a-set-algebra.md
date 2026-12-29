---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[다섯 점을 세 조각으로만 볼 수 있을 때]
$X = \{1, 2, 3, 4, 5\}$라 하고, 함수 $\xi : X \to \{1, 2, 3\}$을 $\xi(1) = \xi(2) = 1$, $\xi(3) = 2$, $\xi(4) = \xi(5) = 3$으로 정하자. $\mathcal{A}$를 $J \subseteq \{1, 2, 3\}$에 대한 $\xi^{-1}(J)$ 전체의 집합이라 하고, $p_1 = \tfrac{1}{2}$, $p_2 = \tfrac{1}{3}$, $p_3 = \tfrac{1}{6}$에 대하여 $\mu(\xi^{-1}(J)) = \sum_{j \in J} p_j$로 정하자.

1. $(X, \mathcal{A}, \mu)$가 집합대수 확률공간임을 보여라. $\mathcal{A}$의 원소는 몇 개인가?
2. $f(1) = f(2) = 3$, $f(3) = 0$, $f(4) = f(5) = 6$인 함수 $f$가 단순함수임을 보이고 적분을 구하여라. $g(x) = x$는 단순함수인가?
3. $\mu$-영집합은 $\emptyset$뿐임을 보이고, $g(x) = x$가 적분가능하지 않음을 보여라.
4. $p_1 = p_2 = \tfrac{1}{2}$, $p_3 = 0$으로 바꾸자. $h(1) = h(2) = 1$, $h(3) = 3$, $h(4) = 4$, $h(5) = 5$인 함수 $h$는 단순함수인가? 적분가능한가? 적분가능하면 적분을 구하여라.
:::

:::solution
**1.** $\xi$는 전사이므로 $J$가 다르면 $\xi^{-1}(J)$도 다르다. 따라서 $\mathcal{A}$의 원소는 $2^3 = 8$개이고, $\mu$의 값은 하나로 정해진다. $X = \xi^{-1}(\{1, 2, 3\})$이고, $X - \xi^{-1}(J) = \xi^{-1}(\{1, 2, 3\} - J)$, $\xi^{-1}(J) \cup \xi^{-1}(J') = \xi^{-1}(J \cup J')$이므로 $\mathcal{A}$는 집합대수이다.

$J \subseteq \{1, 2, 3\}$에서 $P(J) = \sum_{j \in J} p_j$로 두면, $p_1 + p_2 + p_3 = 1$이므로 $P$는 [[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)에 의해 $\{1, 2, 3\}$의 부분집합 전체 위의 확률이다. $\mu(X) = P(\{1, 2, 3\}) = 1$이다. $\mathcal{A}$의 원소로 된 서로소인 집합열의 $n$번째 항을 $\xi^{-1}(J_n)$이라 하자. $\xi$가 전사이므로 $J_n$들도 서로소이고, 합집합은 $\xi^{-1}\bigl(\bigcup_{n=1}^{\infty} J_n\bigr)$이다. $P$의 (SP2)가 그대로 $\mu$의 (SP2)이다.

**2.** $f$는 $\xi$의 값 $1$, $2$, $3$에 따라 값이 $3$, $0$, $6$인 함수이다. [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (1)의 (i)에 의해 $f$는 단순함수이고
$$
\int f\,d\mu = 3 \cdot \tfrac{1}{2} + 0 \cdot \tfrac{1}{3} + 6 \cdot \tfrac{1}{6} = \tfrac{5}{2}
$$
이다. $g(x) = x$이면 $\{g = 1\} = \{1\}$이다. $1$을 원소로 갖는 $\mathcal{A}$의 원소는 모두 $2$도 원소로 가지므로 $\{1\} \notin \mathcal{A}$이고, $g$는 단순함수가 아니다.

**3.** $E$가 $\mu$-영집합이고 $x \in E$라 하자. $E$의 $\mu$-영 덮개열 $(A_n)$을 잡으면 $x \in A_n$인 $n$이 무한히 많다. 그런 $A_n$은 조각 $\xi^{-1}(\{\xi(x)\})$를 포함하므로 $\mu(A_n) \ge \tfrac{1}{6}$이다. 그러면 $\sum_{n=1}^{\infty} \mu(A_n) = \infty$이므로 모순이다. 따라서 $\mu$-영집합은 $\emptyset$뿐이고, 이 확률공간에서 "$\mu$-거의 모든 $x$에서"는 "모든 $x$에서"와 같은 말이다.

$g$가 적분가능하다고 하고 급수 표현 $(\varphi_j)$를 잡자. 그러면 모든 $x \in X$에서 $x = \sum_{j=1}^{\infty} \varphi_j(x)$이다. $c = \varphi_j(1)$이면 $\{\varphi_j = c\}$는 $1$을 원소로 갖는 $\mathcal{A}$의 원소이므로 $2$도 원소로 갖는다. 곧 모든 $j$에서 $\varphi_j(1) = \varphi_j(2)$이다. 두 급수의 합도 같으므로 $1 = 2$가 되어 모순이다.

**4.** $\{h = 4\} = \{4\} \notin \mathcal{A}$이므로 $h$는 단순함수가 아니다. 그러나 $\mu(\{4, 5\}) = 0$이므로 $\{4, 5\}$는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (4)의 (i)에 의해 $\mu$-영집합이다. $s(1) = s(2) = 1$, $s(3) = 3$, $s(4) = s(5) = 0$으로 두면 $s$는 단순함수이고 $\mu$-거의 모든 $x$에서 $h(x) = s(x)$이다. [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (2)의 (ii), (iii)에 의해 $h$는 적분가능하고
$$
\int h\,d\mu = \int s\,d\mu = 1 \cdot \tfrac{1}{2} + 3 \cdot \tfrac{1}{2} = 2
$$
이다. 한 조각 안의 두 점을 구별하는 함수는, 그 조각의 확률이 $0$일 때에만 적분가능할 수 있다.
:::

:::exercise[모자란 확률의 합이 1보다 작은 집합열]
$(X, \mathcal{A}, \mu)$가 집합대수 확률공간이고 $(A_n)$이 $\mathcal{A}$의 원소로 된 집합열이라 하자. $E = \bigcap_{n=1}^{\infty} A_n$으로 두고
$$
s = \sum_{n=1}^{\infty} \bigl(1 - \mu(A_n)\bigr) < 1
$$
이라 하자.

1. $E$는 $\mu$-영집합이 아님을 보여라. 특히 $E \ne \emptyset$이다.
2. $s = 1$이면 $E = \emptyset$일 수 있음을 $([0, 1), \mathcal{I}, \lambda)$의 예로 보여라. $\lambda$는 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 길이이다.
:::

:::solution
**1.** $E$가 $\mu$-영집합이라 하고 $E$의 $\mu$-영 덮개열 $(C_n)$을 잡자. $1 - s > 0$이므로 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (1)의 (i)에 의해 $\sum_{n=m}^{\infty} \mu(C_n) < 1 - s$인 자연수 $m$이 있고 $E \subseteq \bigcup_{n=m}^{\infty} C_n$이다.

$2n - 1$번째 항이 $X - A_n$이고 $2n$번째 항이 $C_{n+m-1}$인 집합열을 $(D_i)$라 하자. $x \in E$이면 $x$는 어떤 $C_{n+m-1}$의 원소이고, $x \notin E$이면 $x$는 어떤 $X - A_n$의 원소이다. 그러므로 $X = \bigcup_{i=1}^{\infty} D_i$이다. [[set-algebra-probability|집합대수와 그 위의 확률]]의 (2)의 (iii)에 의해 $\mu(X - A_n) = 1 - \mu(A_n)$이므로, 모든 자연수 $N$에서
$$
\begin{aligned}
\sum_{i=1}^{2N} \mu(D_i) &\le s + \sum_{n=m}^{\infty} \mu(C_n) \\
&< 1
\end{aligned}
$$
이고, 가운데 수는 $N$과 관계없다. 따라서 $\sum_{i=1}^{\infty} \mu(D_i) < 1$이다. 그런데 집합대수와 그 위의 확률의 (3)의 (i)에 의해 $1 = \mu(X) \le \sum_{i=1}^{\infty} \mu(D_i)$이므로 모순이다. 공집합은 $\mu$-영집합이므로 $E \ne \emptyset$이다.

**2.** 자연수 $n$에 대하여
$$
\begin{gathered}
I_n = \bigl[1 - 2^{-(n-1)},\ 1 - 2^{-n}\bigr), \\
A_n = [0, 1) - I_n
\end{gathered}
$$
으로 두자. $1 - \lambda(A_n) = \lambda(I_n) = 2^{-n}$이므로 $s = \sum_{n=1}^{\infty} 2^{-n} = 1$이다. $x \in [0, 1)$이면 $2^{-n} < 1 - x$인 자연수 $n$이 있다. 그 가운데 가장 작은 것을 잡으면 $2^{-(n-1)} \ge 1 - x$이므로 $x \in I_n$이다($n = 1$이면 $2^0 = 1 \ge 1 - x$이다). 곧 $x \notin A_n$이다. 따라서 $\bigcap_{n=1}^{\infty} A_n = \emptyset$이다.
:::

:::exercise[역수를 끝점으로 하는 조각마다 상수인 함수]
$([0, 1), \mathcal{I}, \lambda)$에서 자연수 $k$에 대하여 $I_k = \bigl[\tfrac{1}{k+1}, \tfrac{1}{k}\bigr)$로 두자. 실수열 $(a_k)$에 대하여 $f(0) = 0$이고 $x \in I_k$이면 $f(x) = a_k$인 함수 $f$를 생각하자.

1. $f$가 적분가능한 것은 정확히
   $$
   \sum_{k=1}^{\infty} \frac{|a_k|}{k(k+1)} < \infty
   $$
   일 때임을 보이고, 이때 $\int f\,d\lambda = \sum_{k=1}^{\infty} \tfrac{a_k}{k(k+1)}$임을 보여라.
2. $a_k = k$, $a_k = \tfrac{1}{k+2}$, $a_k = (-1)^k \sqrt{k}$ 가운데 $f$가 적분가능한 것을 고르고, $a_k = \tfrac{1}{k+2}$일 때의 적분을 구하여라.
3. $g(0) = 0$이고 $0 < x < 1$이면 $g(x) = \tfrac{1}{x}$인 함수 $g$가 적분가능하지 않음을 보여라.
:::

:::solution
**1.** $0 < x < 1$이면 $\tfrac{1}{x} > 1$이다. $\tfrac{1}{x} \le k + 1$인 가장 작은 자연수 $k$는 $k < \tfrac{1}{x} \le k + 1$을 만족하고, 이런 $k$는 하나뿐이다. 곧 $x$는 정확히 하나의 $I_k$에 든다. 그래서 $f$는 모든 점에서 정해진다. 또 $\lambda(I_k) = \tfrac{1}{k} - \tfrac{1}{k+1} = \tfrac{1}{k(k+1)}$이다.

$\varphi_k = a_k \chi_{I_k}$로 두면 $\lVert \varphi_k \rVert_1 = \tfrac{|a_k|}{k(k+1)}$이다. 모든 $x \in [0, 1)$에서 $\varphi_k(x) \ne 0$인 $k$는 많아야 하나이고 $f(x) = \sum_{k=1}^{\infty} \varphi_k(x)$이다. 그러므로 $\sum_{k=1}^{\infty} \lVert \varphi_k \rVert_1 < \infty$이면 $(\varphi_k)$는 $f$의 급수 표현이다. 이때 $f$는 적분가능하고 적분은 $\sum_{k=1}^{\infty} \int \varphi_k\,d\lambda = \sum_{k=1}^{\infty} \tfrac{a_k}{k(k+1)}$이다.

거꾸로 $f$가 적분가능하다고 하자. [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (3)의 (ii)에 의해 $|f|$도 적분가능하다. 자연수 $K$에 대하여 $w_K = \sum_{k=1}^{K} |a_k| \chi_{I_k}$는 모든 점에서 $|f|$ 이하인 단순함수이므로, 같은 항목의 (2)의 (i)에 의해
$$
\sum_{k=1}^{K} \frac{|a_k|}{k(k+1)} = \int w_K\,d\lambda \le \lVert f \rVert_1
$$
이다. 부분합이 위로 유계이므로 합은 유한하다.

**2.** $a_k = k$이면 합은 $\sum_{k=1}^{\infty} \tfrac{1}{k+1}$이고, 이것은 조화급수에서 첫 항을 뺀 것이므로 발산한다([[comparison-test|비교 판정법]]의 (6)). $f$는 적분가능하지 않다.

$a_k = \tfrac{1}{k+2}$이면
$$
\begin{aligned}
&\frac{1}{k(k+1)(k+2)} \\
&\ = \frac{1}{2}\Bigl(\frac{1}{k(k+1)} - \frac{1}{(k+1)(k+2)}\Bigr)
\end{aligned}
$$
이므로 $K$번째 부분합은 $\tfrac{1}{2}\bigl(\tfrac{1}{2} - \tfrac{1}{(K+1)(K+2)}\bigr)$이다([[telescoping-sum|망원 합]]의 (3)). 따라서 $f$는 적분가능하고 적분은 $\tfrac{1}{4}$이다.

$a_k = (-1)^k \sqrt{k}$이면
$$
\frac{|a_k|}{k(k+1)} \le \frac{\sqrt{k}}{k^2} = \frac{1}{k^{3/2}}
$$
이고, 오른쪽의 급수는 [[p-series|p-급수]]의 (1)에 의해 수렴한다. $f$는 적분가능하다. $f$가 유계가 아니라는 것은 걸림돌이 되지 않는다.

**3.** $x \in I_k$이면 $\tfrac{1}{x} > k$이다. $g$가 적분가능하다면 모든 $K$에서 단순함수 $\sum_{k=1}^{K} k\,\chi_{I_k}$가 모든 점에서 $g$ 이하이므로
$$
\sum_{k=1}^{K} \frac{1}{k+1} \le \int g\,d\lambda
$$
이다. 왼쪽은 $K$가 커질 때 위로 유계가 아니므로 모순이다.
:::

:::exercise[이웃한 두 숫자가 같지 않은 소수]
$x \in [0, 1)$과 자연수 $n$에 대하여 $x$의 소수점 아래 $n$번째 숫자를 $d_n(x) = \lfloor 10^n x \rfloor - 10 \lfloor 10^{n-1} x \rfloor$로 정하자. 길이 $\lambda$에 대하여 다음을 보여라.

1. 자연수 $n$에 대하여 $A_n$을, $1 \le i \le n - 1$인 모든 $i$에서 $d_i(x) \ne d_{i+1}(x)$인 $x \in [0, 1)$ 전체의 집합이라 하자($A_1 = [0, 1)$이다). $A_n \in \mathcal{I}$이고 $\lambda(A_n) = \bigl(\tfrac{9}{10}\bigr)^{n-1}$이다.
2. 이웃한 두 숫자가 한 번도 같지 않은 $x$ 전체의 집합은 $\lambda$-영집합이다. 총합이 $10$인 영 덮개열을 하나 들어라.
3. $\lambda$-거의 모든 $x$에서 $d_i(x) = d_{i+1}(x)$인 자연수 $i$가 무한히 많다.
:::

:::solution
**1.** $0 \le j < 10^n$인 정수 $j$에 대하여 $J_j = \bigl[\tfrac{j}{10^n}, \tfrac{j+1}{10^n}\bigr)$로 두자. $[0, 1)$은 이 $10^n$개의 구간의 서로소인 합집합이다. $x \in J_j$이면 $\lfloor 10^n x \rfloor = j$이고, $0 \le i \le n$에서 $\lfloor 10^i x \rfloor$는 $\tfrac{j}{10^{n-i}}$ 이하인 가장 큰 정수이다. 그러므로 $d_1, \dots, d_n$은 $J_j$에서 상수이다. $\lfloor x \rfloor = 0$이므로
$$
\begin{aligned}
&\sum_{i=1}^{n} 10^{n-i} d_i(x) \\
&\ = \sum_{i=1}^{n} \bigl(10^{n-i} \lfloor 10^i x \rfloor \\
&\qquad\quad - 10^{n-i+1} \lfloor 10^{i-1} x \rfloor\bigr) \\
&\ = \lfloor 10^n x \rfloor = j
\end{aligned}
$$
이다. 따라서 $j$가 다르면 숫자의 열 $(d_1, \dots, d_n)$도 다르다. $j$의 개수와 $0$부터 $9$까지의 숫자로 된 길이 $n$인 열의 개수가 모두 $10^n$이므로, 그런 열마다 그것이 처음 $n$개의 숫자인 구간 $J_j$가 정확히 하나 있다.

이웃한 두 숫자가 다른 길이 $n$인 열은 $10 \cdot 9^{n-1}$개이다. 첫 숫자를 고르는 방법이 $10$가지이고, 그 뒤로는 바로 앞의 숫자만 빼면 되기 때문이다. $A_n$은 그런 열에 대응하는 $J_j$들의 서로소인 합집합이므로 $\mathcal{I}$의 원소이고, 길이는 $10 \cdot 9^{n-1} \cdot 10^{-n} = \bigl(\tfrac{9}{10}\bigr)^{n-1}$이다.

**2.** 이 집합을 $E$라 하면 모든 $n$에서 $E \subseteq A_n$이므로 $E \subseteq \limsup_{n \to \infty} A_n$이다. [[geometric-series|등비급수]]의 (2)에 의해 $\sum_{n=1}^{\infty} \lambda(A_n) = \tfrac{1}{1 - 9/10} = 10$이다. 따라서 $(A_n)$은 총합이 $10$인 $E$의 $\lambda$-영 덮개열이다.

**3.** 자연수 $k$에 대하여 $E_k$를, $k$ 이상인 모든 $i$에서 $d_i(x) \ne d_{i+1}(x)$인 $x$ 전체의 집합이라 하자. 자연수 $n$에 대하여 $A_{k,n}$을, $k \le i \le k + n - 2$인 모든 $i$에서 $d_i(x) \ne d_{i+1}(x)$인 $x$ 전체의 집합이라 하자($n = 1$이면 $[0, 1)$이다). 이 조건은 처음 $k + n - 1$개의 숫자에 관한 것이다. 처음 $k - 1$개는 아무 숫자여도 되므로 조건에 맞는 열은 $10^{k-1} \cdot 10 \cdot 9^{n-1}$개이고, 1번과 같이 $\lambda(A_{k,n}) = \bigl(\tfrac{9}{10}\bigr)^{n-1}$이다. 모든 $n$에서 $E_k \subseteq A_{k,n}$이므로 $n$번째 항이 $A_{k,n}$인 집합열은 $E_k$의 $\lambda$-영 덮개열이다.

이렇게 모든 $k$의 덮개열이 식으로 주어졌으므로 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (3)에 의해 $\bigcup_{k=1}^{\infty} E_k$는 $\lambda$-영집합이다. $d_i(x) = d_{i+1}(x)$인 $i$가 유한 개뿐이거나 없는 $x$는 어떤 $E_k$의 원소이다. 그러므로 $\lambda$-거의 모든 $x$에서 그런 $i$는 무한히 많다.
:::

:::exercise[두 글자의 개수만으로 정해지는 확률]
$S = \{1, 2\}$라 하자. 길이 $n$인 낱말 $u$에 글자 $1$이 $k$개 있을 때
$$
p(u) = \frac{k!\,(n-k)!}{(n+1)!}
$$
로 정한다.

1. $p$가 일관된 함수임을 보여라.
2. $\mu$를 모든 낱말 $u$에서 $\mu([u]) = p(u)$인 $\mathcal{C}_S$ 위의 확률이라 하자. $0 \le k \le n$일 때, 처음 $n$글자 가운데 $1$이 정확히 $k$개인 열 전체의 집합의 확률이 $k$에 관계없이 $\tfrac{1}{n+1}$임을 보여라.
3. $\mu([1])$, $\mu([11])$을 구하여라. 첫 글자가 $1$일 때 둘째 글자도 $1$인 비율은 얼마인가?
4. 모든 글자가 $1$인 열 $x$ 하나로 된 집합이 $\mu$-영집합임을 보여라.
:::

:::solution
**1.** 빈 낱말에서는 $n = k = 0$이고 $p$의 값은 $\tfrac{0!\,0!}{1!} = 1$이다. 길이 $n$인 낱말 $u$에 $1$이 $k$개 있으면 $u1$에는 $k + 1$개, $u2$에는 $k$개가 있으므로
$$
\begin{aligned}
&p(u1) + p(u2) \\
&\ = \frac{(k+1)!\,(n-k)!}{(n+2)!} \\
&\quad + \frac{k!\,(n+1-k)!}{(n+2)!} \\
&\ = \frac{k!\,(n-k)!}{(n+2)!} \\
&\quad \cdot \bigl((k + 1) + (n + 1 - k)\bigr) \\
&\ = \frac{k!\,(n-k)!\,(n+2)}{(n+2)!} = p(u)
\end{aligned}
$$
이다. $p$의 값은 모두 양수이다. 위의 등식에서 $p(u1) \le p(u)$이고 $p(u2) \le p(u)$이므로, 빈 낱말에서 시작한 귀납법으로 모든 값이 $1$ 이하이다.

**2.** 길이 $n$인 낱말 가운데 $1$이 $k$개인 것은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (2)에 의해 $C(n, k)$개이다. $C(n, k) = \tfrac{n!}{k!\,(n-k)!}$이므로([[binomial-coefficient|이항계수]]의 (6), $k = 0$이거나 $k = n$이면 (2)) [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (ii)에 의해 구하는 확률은
$$
\begin{aligned}
C(n, k) \cdot \frac{k!\,(n-k)!}{(n+1)!} &= \frac{n!}{(n+1)!} \\
&= \frac{1}{n+1}
\end{aligned}
$$
이다.

**3.** $\mu([1]) = \tfrac{1!\,0!}{2!} = \tfrac{1}{2}$이고 $\mu([11]) = \tfrac{2!\,0!}{3!} = \tfrac{1}{3}$이다. 비율은 $\tfrac{1/3}{1/2} = \tfrac{2}{3}$이다. 공정한 동전이라면 이 비율은 $\tfrac{1}{2}$이다. 이 확률에서는 앞에 $1$이 나왔다는 것이 뒤에 $1$이 나올 비율을 높인다.

**4.** $1$을 $n$번 이은 낱말을 $1^n$으로 쓰면 $\mu([1^n]) = \tfrac{n!\,0!}{(n+1)!} = \tfrac{1}{n+1}$이다. $n$번째 항이 $[1^n]$인 집합열은 총합이 $\infty$이므로 영 덮개열이 아니다. 대신 $j$번째 항이 $[1^{2^j}]$인 집합열을 쓰자. 총합은
$$
\sum_{j=1}^{\infty} \frac{1}{2^j + 1} \le \sum_{j=1}^{\infty} 2^{-j} = 1
$$
이고, 모든 글자가 $1$인 열은 모든 $[1^{2^j}]$의 원소이다. 따라서 이 집합열은 구하는 $\mu$-영 덮개열이다.
:::

:::exercise[모든 구간과 만나는 길이 1/2짜리 구간열]
자연수 $m$은 $m = 2^j + i$($j \ge 0$, $0 \le i < 2^j$인 정수)의 꼴로 정확히 한 가지로 쓸 수 있다. 이 $j$, $i$에 대하여
$$
I_m = \Bigl[\frac{i}{2^j},\ \frac{i}{2^j} + \frac{1}{4^{j+1}}\Bigr)
$$
로 두고 $U = \bigcup_{m=1}^{\infty} I_m$이라 하자.

1. $\sum_{m=1}^{\infty} \lambda(I_m) = \tfrac{1}{2}$임을 보여라.
2. $U$가 $\mathcal{I}$의 공집합이 아닌 모든 원소와 만남을 보여라. $U$를 포함하는 $\mathcal{I}$의 원소는 무엇인가? $U \in \mathcal{I}$인가?
3. $K = [0, 1) - U$라 하자. $K$는 $a < b$인 어떤 $[a, b)$도 포함하지 않지만 $\lambda$-영집합이 아님을 보여라.
:::

:::solution
**1.** $\tfrac{i}{2^j} + \tfrac{1}{4^{j+1}} \le \tfrac{i+1}{2^j} \le 1$이므로 $I_m$은 $\mathcal{I}$의 원소이고 $\lambda(I_m) = \tfrac{1}{4^{j+1}}$이다. $2^j \le m < 2^{j+1}$인 $2^j$개의 $m$에 걸친 합은 $\tfrac{2^j}{4^{j+1}} = \tfrac{1}{4} \cdot \bigl(\tfrac{1}{2}\bigr)^j$이다. 항이 $0$ 이상이므로 $m < 2^{J}$까지의 부분합 $\tfrac{1}{4} \sum_{j=0}^{J-1} \bigl(\tfrac{1}{2}\bigr)^j$의 극한이 전체의 합이고, 그 값은 $\tfrac{1}{4} \cdot 2 = \tfrac{1}{2}$이다.

**2.** [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 (1)의 (iv)에 의해 $\mathcal{I}$의 공집합이 아닌 원소는 $0 \le a < b \le 1$인 어떤 $[a, b)$를 포함한다. $2^{-j} < b - a$인 $j \ge 0$을 잡고, $i$를 $2^j a$ 이상인 가장 작은 정수라 하자. $i \ge 0$이고 $a \le \tfrac{i}{2^j} < a + 2^{-j} < b \le 1$이므로 $i < 2^j$이다. $\tfrac{i}{2^j}$는 $I_{2^j + i}$의 원소이면서 $[a, b)$의 원소이다.

$A \in \mathcal{I}$이고 $U \subseteq A$이면 $[0, 1) - A$는 $U$와 만나지 않는 $\mathcal{I}$의 원소이므로 공집합이다. 따라서 $U$를 포함하는 $\mathcal{I}$의 원소는 $[0, 1)$뿐이고, 그 길이는 $1$이다. $U \in \mathcal{I}$라면 $U = [0, 1)$이고, [[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (i)에 의해 $1 = \lambda(U) \le \sum_{m=1}^{\infty} \lambda(I_m) = \tfrac{1}{2}$이 되어 모순이다. 그러므로 $U \notin \mathcal{I}$이다. 길이의 합이 $\tfrac{1}{2}$인 구간열의 합집합을 $\mathcal{I}$의 원소 하나로 덮으려면 길이 $1$이 든다.

**3.** $a < b$이고 $[a, b) \subseteq K$라면 $[a, b)$는 $U$와 만나지 않는 $\mathcal{I}$의 공집합이 아닌 원소가 되어 2번과 모순이다.

$K$가 $\lambda$-영집합이라 하자. [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (1)의 (i)에 의해 $K \subseteq \bigcup_{n=1}^{\infty} C_n$이고 $\sum_{n=1}^{\infty} \lambda(C_n) < \tfrac{1}{4}$인 $\mathcal{I}$의 원소로 된 집합열 $(C_n)$이 있다. 홀수 번째 항에 $I_m$들을, 짝수 번째 항에 $C_n$들을 차례로 놓은 집합열의 합집합은 $U \cup K = [0, 1)$이고, 확률의 합은 $\tfrac{1}{2} + \tfrac{1}{4} = \tfrac{3}{4}$ 이하이다. 집합대수와 그 위의 확률의 (3)의 (i)에 의해 $1 \le \tfrac{3}{4}$이 되어 모순이다.
:::
