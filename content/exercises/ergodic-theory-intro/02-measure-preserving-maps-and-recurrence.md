---
written_by: Claude
status: reviewed
sources:
  - ref: kocsard-ergodic-theory
    loc: "5.2절 Induction or renormalization, Theorem 5.1 (p.22) — 문제 '귀환 시각이 유계인 집합 위의 변환'과 같은 발상(처음 돌아온 자리로 보내는 변환이 조건부 확률을 보존한다)"
  - ref: afp-ergodic-theory
    loc: "Recurrence.thy, induced_map_measure_preserving (:1574) — 문제 '귀환 시각이 유계인 집합 위의 변환'과 같은 발상(처음 돌아온 자리로 보내는 변환의 측도 보존)"
added: 2026-12-29
---

:::exercise[두 상태 마르코프 시프트에서 1로 돌아오는 시각]
$S = \{1, 2\}$이고
$$
w = \begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} \end{pmatrix}, \qquad
P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\[2pt] \tfrac{1}{4} & \tfrac{3}{4} \end{pmatrix}
$$
라 하자. $\mu = \mu_{w,P}$이고 $T = \operatorname{shift}$이다.

1. $wP = w$임을 확인하고, $x_5 = x_7 = 1$인 열 $x$ 전체의 집합의 확률을 구하여라.
2. $A = [1]$이라 하자. $0$ 이상인 모든 정수 $n$에서 $\mu(A_{>n})$을 구하여라.
3. $A$ 위의 귀환 시각의 평균을 구하여라.
:::

:::solution
**1.** $wP$의 첫째 성분은 $\tfrac{1}{3} \cdot \tfrac{1}{2} + \tfrac{2}{3} \cdot \tfrac{1}{4} = \tfrac{1}{3}$, 둘째 성분은 $\tfrac{1}{3} \cdot \tfrac{1}{2} + \tfrac{2}{3} \cdot \tfrac{3}{4} = \tfrac{2}{3}$이다. 따라서 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (4)의 (ii)에 의해 $\operatorname{shift}$는 보측변환이다. 구하는 집합은 낱말 $111$과 $121$에 대한 $T^{-4}([111] \cup [121])$이므로 확률은
$$
\begin{aligned}
&p(111) + p(121) \\
&\ = \tfrac{1}{3} \cdot \tfrac{1}{2} \cdot \tfrac{1}{2} + \tfrac{1}{3} \cdot \tfrac{1}{2} \cdot \tfrac{1}{4} = \tfrac{1}{8}
\end{aligned}
$$
이다.

**2.** $T^n(x) \in A$인 것은 $x_{n+1} = 1$인 것과 같다. 그러므로 $A_{>n}$은 $1$ 뒤에 $2$를 $n$번 이은 낱말의 기둥집합이다. $\mu(A_{>0}) = \tfrac{1}{3}$이고 $n \ge 1$이면
$$
\mu(A_{>n}) = \tfrac{1}{3} \cdot \tfrac{1}{2} \cdot \bigl(\tfrac{3}{4}\bigr)^{n-1} = \tfrac{1}{6} \bigl(\tfrac{3}{4}\bigr)^{n-1}
$$
이다.

**3.** [[return-time-formula|귀환 시각의 합 공식]]의 (3), (4)에 의해
$$
\begin{aligned}
\int \operatorname{ret}_A^{\circ}\,d\mu &= \sum_{n=0}^{\infty} \mu(A_{>n}) \\
&= \tfrac{1}{3} + \tfrac{1}{6} \cdot \frac{1}{1 - 3/4} \\
&= \tfrac{1}{3} + \tfrac{2}{3} = 1
\end{aligned}
$$
이다. 귀환 시각의 평균은 $1 / \tfrac{1}{3} = 3$이다.
:::

:::exercise[세 구간의 자리를 바꾸는 변환]
$T : [0, 1) \to [0, 1)$을 다음과 같이 정하자.
$$
T(x) =
\begin{cases}
x + \tfrac{1}{2} & (0 \le x < \tfrac{1}{2}) \\[2pt]
x - \tfrac{1}{3} & (\tfrac{1}{2} \le x < \tfrac{5}{6}) \\[2pt]
x - \tfrac{5}{6} & (\tfrac{5}{6} \le x < 1)
\end{cases}
$$

1. $T$가 $([0, 1), \mathcal{I}, \lambda)$의 보측변환임을 보여라.
2. $0 \le i \le 5$에서 $c_i = \bigl[\tfrac{i}{6}, \tfrac{i+1}{6}\bigr)$로 두자. $T$가 각 $c_i$를 어디로 옮기는지 구하고, $T^6$이 항등함수임을 보여라.
3. $A = [0, \tfrac{1}{3})$에서 $\operatorname{ret}_A$를 모든 점에서 구하여라. $1 \le N \le 4$에서 $V_N$을 구하고 $\int \operatorname{ret}_{A,N}\,d\lambda = \lambda(V_N)$임을 직접 확인하여라.
:::

:::solution
**1.** 세 구간은 차례로 $[\tfrac{1}{2}, 1)$, $[\tfrac{1}{6}, \tfrac{1}{2})$, $[0, \tfrac{1}{6})$ 위로 평행이동된다. 이 셋은 서로소이고 합집합이 $[0, 1)$이므로 $T$는 전단사이다. $0 \le c \le d \le 1$이면 $T^{-1}([c, d))$는 $[c, d)$와 이 세 구간의 교집합을 저마다 평행이동한 세 구간의 서로소인 합집합이다. 그러므로 $\mathcal{I}$의 원소이고 길이는 $d - c$이다. $\mathcal{I}$의 모든 원소는 서로소인 유한 개의 $[c, d)$의 합집합이므로 [[measure-preserving-map|보측변환]]의 (2)에 의해 $T$는 보측변환이다.

**2.** $c_0, c_1, c_2$는 $\tfrac{3}{6}$만큼 옮겨져 $c_3, c_4, c_5$로, $c_3, c_4$는 $-\tfrac{2}{6}$만큼 옮겨져 $c_1, c_2$로, $c_5$는 $-\tfrac{5}{6}$만큼 옮겨져 $c_0$으로 간다. 곧
$$
\begin{gathered}
c_0 \to c_3 \to c_1 \to c_4 \\
\to c_2 \to c_5 \to c_0
\end{gathered}
$$
이다. $T$는 각 $c_i$에서 평행이동이므로 $T^6$은 각 $c_i$를 자기 자신으로 보내는 평행이동, 곧 항등함수이다.

**3.** $A = c_0 \cup c_1$이다. $x \in c_0$이면 $c_3$을 지나 $c_1$에 이르므로 $\operatorname{ret}_A(x) = 2$이고, $x \in c_1$이면 $c_4, c_2, c_5$를 지나 $c_0$에 이르므로 $\operatorname{ret}_A(x) = 4$이다.

$T^{-1}(c_0) = c_5$, $T^{-1}(c_1) = c_3$, $T^{-1}(c_5) = c_2$, $T^{-1}(c_3) = c_0$, $T^{-1}(c_2) = c_4$이므로
$$
\begin{aligned}
V_1 &= c_0 \cup c_1, \\
V_2 &= V_1 \cup c_3 \cup c_5, \\
V_3 &= V_2 \cup c_2, \\
V_4 &= V_3 \cup c_4 = [0, 1)
\end{aligned}
$$
이고 길이는 차례로 $\tfrac{2}{6}, \tfrac{4}{6}, \tfrac{5}{6}, 1$이다. $\operatorname{ret}_{A,N}$은 $c_0$에서 $\min\{2, N\}$, $c_1$에서 $\min\{4, N\}$이므로 적분은 차례로 $\tfrac{1+1}{6}, \tfrac{2+2}{6}, \tfrac{2+3}{6}, \tfrac{2+4}{6}$이다. 네 $N$에서 모두 두 값이 같다. $A$ 위의 귀환 시각의 평균은 $1 / \tfrac{1}{3} = 3$, 곧 $2$와 $4$의 가운데이다.
:::

:::exercise[b배 사상과 회전을 바꾸어 합성하기]
$b$는 자연수, $\alpha$는 실수이다. $T_b$와 $R_\alpha$는 [[measure-preserving-map-examples|보측변환의 예]]의 $b$배 사상과 회전이다.

1. $T_b \circ R_\alpha = R_{b\alpha} \circ T_b$임을 보여라. $T_b \circ R_\alpha = T_b$인 $\alpha$를 모두 구하여라.
2. $B \in \mathcal{I}$라 하자. $B = T_b^{-1}(A)$인 $A \in \mathcal{I}$가 있는 것은 정확히 $R_{1/b}^{-1}(B) = B$일 때임을 보여라.
3. $b \ge 2$이면 자연수 $n$마다 $T_b^n(x) = x$인 $x \in [0, 1)$이 정확히 $b^n - 1$개임을 보여라. $b = 1$이면 어떠한가?
:::

:::solution
**1.** $x \in [0, 1)$이라 하자. $R_\alpha(x)$는 $x + \alpha$에서 정수를 뺀 수이므로, $T_b(R_\alpha(x))$는 $b(x + \alpha)$에서 정수를 뺀 수이다. $T_b(x)$는 $bx$에서 정수를 뺀 수이므로, $R_{b\alpha}(T_b(x))$도 $bx + b\alpha$에서 정수를 뺀 수이다. 두 수의 차는 정수이고 두 수가 모두 $[0, 1)$에 들므로 두 수는 같다.

$T_b$는 전사이므로 $R_{b\alpha} \circ T_b = T_b$인 것은 $R_{b\alpha}$가 항등함수인 것과 같다. 보측변환의 예의 (1)의 (iii)에 의해 이것은 $b\alpha \in \mathbb{Z}$, 곧 $\alpha = \tfrac{j}{b}$인 정수 $j$가 있다는 것과 같다.

**2.** $B = T_b^{-1}(A)$이면 1번에 의해
$$
\begin{aligned}
R_{1/b}^{-1}(B) &= (T_b \circ R_{1/b})^{-1}(A) \\
&= T_b^{-1}(A) = B
\end{aligned}
$$
이다.

거꾸로 $R_{1/b}^{-1}(B) = B$라 하자. $A = \{y \in [0, 1) : \tfrac{y}{b} \in B\}$로 두면 $A$는 $B \cap [0, \tfrac{1}{b})$를 이루는 유한 개의 구간의 끝점에 $b$를 곱한 것이므로 $\mathcal{I}$의 원소이다. $x \in [0, 1)$에 대하여 $j = \lfloor bx \rfloor$, $y = T_b(x)$로 두면 $x = \tfrac{y}{b} + \tfrac{j}{b}$이고 $0 \le j < b$이므로 $x = R_{1/b}^{\,j}\bigl(\tfrac{y}{b}\bigr)$이다. $R_{1/b}^{-1}(B) = B$를 $j$번 쓰면 $x \in B$인 것은 $\tfrac{y}{b} \in B$인 것과 같고, 이것은 $T_b(x) \in A$라는 뜻이다. 따라서 $B = T_b^{-1}(A)$이다.

**3.** 보측변환의 예의 (2)의 (iii)에 의해 $T_b^n = T_c$이고 $c = b^n \ge 2$이다. $T_c(x) = x$이면 $(c - 1)x = \lfloor cx \rfloor$는 정수이다. 거꾸로 $(c - 1)x$가 정수 $j$이면 $cx - x = j$이고 $0 \le x < 1$이므로 $\lfloor cx \rfloor = j$이고 $T_c(x) = x$이다. 그러므로 구하는 점은 $\tfrac{j}{c - 1}$($0 \le j < c - 1$인 정수)이고 $c - 1 = b^n - 1$개이다. $b = 1$이면 $T_1$은 항등함수이므로 모든 점이 조건을 만족하고, 위의 식에서 $c - 1 = 0$이 되어 나눌 수 없다.
:::

:::exercise[미리 고른 시각들의 차에서 돌아오기]
$(X, \mathcal{A}, \mu, T)$가 보측계이고 $A \in \mathcal{A}$이며 $\mu(A) > 0$이라 하자.

1. $r$이 자연수이고 $r\,\mu(A) > 1$이며 $0 \le n_1 < n_2 < \dots < n_r$이 정수이면, $\mu\bigl(A \cap T^{-(n_j - n_i)}(A)\bigr) > 0$인 $i < j$가 있음을 보여라.
2. $\mu(A \cap T^{-n}(A)) > 0$인 $n$을 다음 꼴로 잡을 수 있음을 보여라.
   - (가) 미리 정한 자연수 $m$의 배수인 자연수
   - (나) $0 \le i < j$인 정수 $i$, $j$에 대한 $2^j - 2^i$
3. $n$을 $2^j$($j \ge 0$)의 꼴로는 잡을 수 없는 보측계와 $A$의 예를 들어라.
:::

:::solution
**1.** $B_i = T^{-n_i}(A)$로 두면 $\mu(B_i) = \mu(A)$이다. $i < j$이면
$$
B_i \cap B_j = T^{-n_i}\bigl(A \cap T^{-(n_j - n_i)}(A)\bigr)
$$
이므로 $\mu(B_i \cap B_j) = \mu\bigl(A \cap T^{-(n_j - n_i)}(A)\bigr)$이다. 이 값이 모든 $i < j$에서 $0$이라 하자. $B_j' = B_j - \bigcup_{i=1}^{j-1} B_i$로 두면 $B_1', \dots, B_r'$은 서로소이다. $B_j - B_j'$은 확률이 $0$인 $B_i \cap B_j$($i < j$)들의 합집합이므로 확률이 $0$이고 $\mu(B_j') = \mu(A)$이다. 그러면 $r\,\mu(A) = \sum_{j=1}^{r} \mu(B_j') \le 1$이 되어 모순이다.

**2.** $r\,\mu(A) > 1$인 자연수 $r$을 잡자. (가) $n_i = (i - 1)m$으로 두면 차 $n_j - n_i = (j - i)m$은 $m$의 배수인 자연수이다. (나) $n_i = 2^{i-1}$로 두면 차는 $2^{j-1} - 2^{i-1}$이다.

**3.** $X = \{0, 1, 2\}$에 고른 확률을 주고 $T$를 $0 \to 1 \to 2 \to 0$으로 정하자. $T$는 전단사이므로 보측변환이다. $A = \{0\}$이면 $A \cap T^{-n}(A)$가 공집합이 아닌 것은 정확히 $3 \mid n$일 때이다. $2^j$은 $3$으로 나누어떨어지지 않으므로 모든 $j \ge 0$에서 $\mu(A \cap T^{-2^j}(A)) = 0$이다. (나)의 꼴로는 $2^2 - 2^0 = 3$이 있다. 1번이 보장하는 것은 고른 시각 자체가 아니라 고른 시각의 차에 관한 것이다.
:::

:::exercise[글자의 개수로 정한 확률에서 돌아오는 시각]
$S = \{1, 2\}$이고, 글자 $1$이 $k$개 있는 길이 $n$인 낱말 $u$에서 $p(u) = \tfrac{k!\,(n-k)!}{(n+1)!}$이라 하자. 단원 1의 연습문제에서 본 대로 $p$는 일관된 함수이다. $\mu$를 $p$가 정하는 확률, $T = \operatorname{shift}$, $A = [1]$이라 하자.

1. $p$가 정상임을 보여라.
2. $\mu(A_{>n})$과 $\mu(V_N)$을 구하고, $A$ 위의 귀환 시각의 평균을 구하여라.
3. $x$에서의 값이 $\bigl(\operatorname{ret}_A^{\circ}(x)\bigr)^2$인 함수가 적분가능하지 않음을 보여라.
:::

:::solution
**1.** $p(u)$는 $u$에 든 $1$과 $2$의 개수만으로 정해진다. 그러므로 $p(1u) = p(u1)$이고 $p(2u) = p(u2)$이다. 일관되다는 조건에서
$$
\begin{aligned}
p(1u) + p(2u) &= p(u1) + p(u2) \\
&= p(u)
\end{aligned}
$$
이므로 $p$는 정상이고, [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (2)에 의해 $T$는 보측변환이다.

**2.** $A_{>n}$은 $1$ 뒤에 $2$를 $n$번 이은 낱말의 기둥집합이므로
$$
\begin{aligned}
\mu(A_{>n}) &= \frac{1!\,n!}{(n+2)!} \\
&= \frac{1}{(n+1)(n+2)}
\end{aligned}
$$
이다. $n = 0$이면 $\tfrac{1}{2} = \mu(A)$이다. $V_N$의 여집합은 처음 $N$글자가 모두 $2$인 열의 집합이므로 $\mu(V_N) = 1 - \tfrac{N!}{(N+1)!} = \tfrac{N}{N+1}$이다. 이것은 [[return-time-formula|귀환 시각의 합 공식]]의 (2)의 $\sum_{n=0}^{N-1} \tfrac{1}{(n+1)(n+2)} = 1 - \tfrac{1}{N+1}$과 맞는다. $N$이 커질 때 $v = 1$이므로 귀환 시각의 평균은 $1 / \tfrac{1}{2} = 2$이다.

**3.** 자연수 $N$에 대하여 $x \in A$에서 $r = \operatorname{ret}_{A,N}(x)$라 하면 $r^2 = \sum_{n=0}^{r-1} (2n + 1)$이고, $0 \le n < N$일 때 $n < r$인 것은 $x \in A_{>n}$인 것과 같다. 그러므로 모든 점에서 $(\operatorname{ret}_{A,N})^2 = \sum_{n=0}^{N-1} (2n+1)\,\chi_{A_{>n}}$이고
$$
\begin{aligned}
&\int (\operatorname{ret}_{A,N})^2\,d\mu \\
&\ = \sum_{n=0}^{N-1} \frac{2n+1}{(n+1)(n+2)} \\
&\ \ge \sum_{n=0}^{N-1} \frac{1}{n+2}
\end{aligned}
$$
이다. 귀환 시각의 합 공식의 (4)에 의해 $\mu$-거의 모든 $x$에서 $\operatorname{ret}_{A,N}(x) \le \operatorname{ret}_A^{\circ}(x)$이다. $(\operatorname{ret}_A^{\circ})^2$이 적분가능하다면 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (2)의 (i)에 의해 위의 합이 모든 $N$에서 $\int (\operatorname{ret}_A^{\circ})^2\,d\mu$ 이하이다. 그런데 조화급수는 발산하므로([[comparison-test|비교 판정법]]의 (6)) 모순이다. 평균은 $2$로 유한하지만, 긴 귀환 시각이 드물지 않아 제곱의 적분은 정해지지 않는다.
:::

:::exercise[조각이 무한히 많은 늘이기]
자연수 $k$에 대하여 $J_k = \bigl[1 - 2^{-(k-1)},\ 1 - 2^{-k}\bigr)$로 두고, $x \in J_k$이면
$$
T(x) = 2^k \bigl(x - 1 + 2^{-(k-1)}\bigr)
$$
으로 정한 $T : [0, 1) \to [0, 1)$을 생각하자. $T$는 $J_k$마다 그것을 $[0, 1)$ 위로 늘인다.

1. $0 \le c \le d \le 1$일 때 $T^{-1}([c, d))$는 서로소인 구간의 열의 합집합이고 그 길이의 합은 $d - c$임을 보여라.
2. 그런데도 $T$가 $([0, 1), \mathcal{I}, \lambda)$의 보측변환이 아님을 보여라.
3. $[0, 1)$을 길이가 양수인 서로소인 구간 $[a_{k-1}, a_k)$($1 \le k \le m$, $a_0 = 0$, $a_m = 1$) 유한 개로 나누고 그 각각을 증가하는 일차함수로 $[0, 1)$ 위로 늘이는 함수 $T'$은 보측변환임을 보여라.
:::

:::solution
**1.** $J_k$들은 서로소이고 합집합이 $[0, 1)$이다. $x \in J_k$일 때 $c \le T(x) < d$인 것은 $x$가
$$
\begin{aligned}
\bigl[&1 - 2^{-(k-1)} + 2^{-k}c, \\
&1 - 2^{-(k-1)} + 2^{-k}d\bigr)
\end{aligned}
$$
에 드는 것과 같다. 이 구간은 $J_k$에 포함되고 길이가 $2^{-k}(d - c)$이다. 길이의 합은 $(d - c) \sum_{k=1}^{\infty} 2^{-k} = d - c$이다.

**2.** $B = T^{-1}([0, \tfrac{1}{2}))$이 $\mathcal{I}$의 원소라 하고 구간 조각을 $[a_1, b_1), \dots, [a_r, b_r)$라 하자. $B$는 모든 $J_k$의 왼쪽 절반을 포함하고 $J_k$의 왼쪽 끝 $1 - 2^{-(k-1)}$은 $k$가 커질 때 $1$로 수렴한다. 그러므로 $b_r < 1$일 수 없고 $b_r = 1$이다. 그러면 $[a_r, 1) \subseteq B$이다. 그런데 $2^{-(k-1)} \le 1 - a_r$인 $k$를 잡으면 $J_k \subseteq [a_r, 1)$이고, $J_k$의 오른쪽 절반은 $B$와 만나지 않으므로 모순이다. 따라서 $T^{-1}([0, \tfrac{1}{2})) \notin \mathcal{I}$이고 $T$는 보측변환이 아니다. 보측변환의 정의는 길이가 맞는 것뿐 아니라 역상이 $\mathcal{I}$에 드는 것도 요구한다.

**3.** $\ell_k = a_k - a_{k-1}$이라 하면 $[a_{k-1}, a_k)$에서 $T'(x) = \tfrac{x - a_{k-1}}{\ell_k}$이고
$$
\begin{aligned}
&T'^{-1}([c, d)) \\
&\ = \bigcup_{k=1}^{m} [a_{k-1} + \ell_k c,\ a_{k-1} + \ell_k d)
\end{aligned}
$$
이다. 이번에는 구간이 $m$개이므로 $\mathcal{I}$의 원소이고, 길이는 $\sum_{k=1}^{m} \ell_k (d - c) = d - c$이다. [[measure-preserving-map|보측변환]]의 (2)에 의해 $T'$은 보측변환이다.
:::

:::exercise[귀환 시각이 유계인 집합 위의 변환]
$(X, \mathcal{A}, \mu, T)$가 보측계이고 $A \in \mathcal{A}$이며 $\mu(A) > 0$이라 하자. 모든 $x \in A$에서 $\operatorname{ret}_A(x) \le N$인 자연수 $N$이 있다고 하자. $\mathcal{A}_A = \{B \in \mathcal{A} : B \subseteq A\}$, $\mu_A(B) = \tfrac{\mu(B)}{\mu(A)}$로 두고, $x \in A$에서 $T_A(x) = T^{n}(x)$($n = \operatorname{ret}_A(x)$)로 정하자.

1. $(A, \mathcal{A}_A, \mu_A)$가 집합대수 확률공간임을 보여라.
2. $B \in \mathcal{A}_A$에 대하여 $C_0 = B$로 두고, 자연수 $n$에 대하여
   $$
   \begin{aligned}
   C_n &= \{x \in X : 0 \le i < n\text{이면} \\
   &\quad T^i(x) \notin A,\ T^n(x) \in B\}, \\
   D_n &= \{x \in A : \operatorname{ret}_A(x) = n, \\
   &\quad T^n(x) \in B\}
   \end{aligned}
   $$
   로 두자. $0$ 이상인 모든 정수 $n$에서 $\mu(C_n) = \mu(D_{n+1}) + \mu(C_{n+1})$임을 보여라.
3. $\mu(C_N) = 0$임을 보이고, $T_A$가 $(A, \mathcal{A}_A, \mu_A)$의 보측변환임을 보여라.
4. 앞의 문제 "세 구간의 자리를 바꾸는 변환"의 $T$와 $A = [0, \tfrac{1}{3})$에서 $T_A$를 구하여라.
:::

:::solution
**1.** $A \in \mathcal{A}_A$이고, $B, B' \in \mathcal{A}_A$이면 $A - B$와 $B \cup B'$은 $A$에 포함되는 $\mathcal{A}$의 원소이다. 따라서 $\mathcal{A}_A$는 $A$ 위의 집합대수이다. $\mu_A(A) = 1$이고 $0 \le \mu_A \le 1$이며, $\mu$의 (SP2)를 $\mu(A)$로 나누면 $\mu_A$의 (SP2)이다.

**2.** 먼저 이 집합들은 $\mathcal{A}$의 원소이다. $C_n$은 $T^{-n}(B)$에서 $T^{-i}(A)$($0 \le i < n$)들을 뺀 것이고, $D_n$은 [[return-time-formula|귀환 시각의 합 공식]]의 (1)의 $\{x \in A : \operatorname{ret}_A(x) = n\}$과 $T^{-n}(B)$의 교집합이기 때문이다.

$x \in T^{-1}(C_n)$인 것은 $1 \le i \le n$인 모든 $i$에서 $T^i(x) \notin A$이고 $T^{n+1}(x) \in B$인 것이다. $B \subseteq A$이므로, 이런 $x$ 가운데 $A$에 드는 것 전체는 $D_{n+1}$이고 $A$에 들지 않는 것 전체는 $C_{n+1}$이다. 곧 $T^{-1}(C_n)$은 $D_{n+1}$과 $C_{n+1}$의 서로소인 합집합이다. $\mu(T^{-1}(C_n)) = \mu(C_n)$이므로 등식이 나온다.

**3.** $n > N$이면 $D_n = \emptyset$이므로 2번에 의해 $\mu(C_N) = \mu(C_{N+1}) = \mu(C_{N+2}) = \cdots$이다. $1 \le n < m$이면 $C_n$의 원소 $x$는 $T^n(x) \in A$이고 $C_m$의 원소 $x$는 $T^n(x) \notin A$이므로 $C_n \cap C_m = \emptyset$이다. 확률이 모두 $\mu(C_N)$인 서로소인 집합이 끝없이 많으므로 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (iv)에 의해 $\mu(C_N) = 0$이다.

2번의 등식을 $n = 0, \dots, N - 1$에서 이어 쓰면
$$
\begin{aligned}
\mu(B) &= \sum_{n=1}^{N} \mu(D_n) + \mu(C_N) \\
&= \sum_{n=1}^{N} \mu(D_n)
\end{aligned}
$$
이다. $T_A^{-1}(B)$는 서로소인 $D_1, \dots, D_N$의 합집합이므로 $\mathcal{A}_A$의 원소이고 확률 $\mu$가 $\mu(B)$이다. $\mu(A)$로 나누면 $\mu_A(T_A^{-1}(B)) = \mu_A(B)$이다.

**4.** $c_0 = [0, \tfrac{1}{6})$의 점은 두 걸음에 $+\tfrac{1}{2}$, $-\tfrac{1}{3}$만큼 움직이므로 $T_A(x) = x + \tfrac{1}{6}$이다. $c_1 = [\tfrac{1}{6}, \tfrac{1}{3})$의 점은 네 걸음에 $+\tfrac{1}{2}$, $-\tfrac{1}{3}$, $+\tfrac{1}{2}$, $-\tfrac{5}{6}$만큼 움직이므로 $T_A(x) = x - \tfrac{1}{6}$이다. $T_A$는 $A$의 왼쪽 절반과 오른쪽 절반을 맞바꾼다.
:::
