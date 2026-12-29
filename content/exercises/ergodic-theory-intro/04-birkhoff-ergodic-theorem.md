---
written_by: Claude
status: reviewed
sources:
  - ref: shi-ergodic-theory-notes
    loc: "Week 6, Theorem 6.2 (p.12) — 문제 '같은 변환에 에르고딕인 두 확률'의 2번과 같은 발상(에르고딕인 확률은 보존되는 두 확률을 섞은 것이 아니다)"
  - ref: kocsard-ergodic-theory
    loc: "7.5절, Exercise 7.8 (p.41) — 문제 '영집합을 버려도 고르지 않은 수렴'과 같은 발상(시간 평균의 수렴이 고른 크기로는 성립하지 않는다)"
  - ref: afp-ergodic-theory
    loc: "Invariants.thy, limit_foTn_over_n (:858) — 문제 '궤도를 따라 본 값의 커지는 빠르기'의 1번과 같은 발상(f(Tⁿx)/n 이 거의 어디서나 0 으로 간다)"
added: 2026-12-29
---

:::exercise[유리수만큼 돌릴 때 점의 위치의 평균]
$q$가 자연수이고 $p$가 $q$와 서로소인 정수이며 $T = R_{p/q}$라 하자. $f(x) = x$이다.

1. 모든 $x \in [0, 1)$에서
   $$
   \operatorname{Av}_\infty f(x) = \frac{q - 1}{2q} + \frac{T_q(x)}{q}
   $$
   임을 보여라. $T_q$는 $q$배 사상이다.
2. 모든 $x$에서 $\bigl|\operatorname{Av}_\infty f(x) - \tfrac{1}{2}\bigr| \le \tfrac{1}{2q}$임을 보이고, 등호가 성립하는 $x$를 모두 구하여라.
3. $T = R_{4/6}$이고 $x = \tfrac{1}{4}$일 때 $\operatorname{Av}_\infty f(x)$를 구하고 궤도를 직접 써서 확인하여라.
:::

:::solution
**1.** $i = \lfloor qx \rfloor$, $t = T_q(x)$로 두면 $0 \le i \le q - 1$이고 $x = \tfrac{i + t}{q}$, $0 \le t < 1$이다. $0 \le j \le q - 1$에 대하여 $i + j$를 $q$로 나눈 나머지를 $r_j$라 하면 $R_{j/q}(x) = \tfrac{r_j + t}{q}$이고, $j$가 $0, \dots, q - 1$을 지나면 $r_j$도 $0, \dots, q - 1$을 꼭 한 번씩 지난다. [[birkhoff-theorem-examples|시간 평균의 극한의 예]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{Av}_\infty f(x) &= \frac{1}{q} \sum_{r=0}^{q-1} \frac{r + t}{q} \\
&= \frac{1}{q^2} \Bigl(\frac{q(q-1)}{2} + qt\Bigr) \\
&= \frac{q-1}{2q} + \frac{t}{q}
\end{aligned}
$$
이다. $q = 1$이면 $T$는 항등함수이고 $T_1(x) = x$이므로 식은 $\operatorname{Av}_\infty f(x) = x$가 되어 맞다.

**2.** 1번에서 $\operatorname{Av}_\infty f(x) - \tfrac{1}{2} = \tfrac{1}{q}\bigl(t - \tfrac{1}{2}\bigr)$이고 $0 \le t < 1$이므로 절댓값은 $\tfrac{1}{2q}$ 이하이다. 등호는 $t = 0$일 때, 곧 $qx$가 정수일 때에만 성립한다. 그런 점은 $x = \tfrac{i}{q}$($0 \le i \le q - 1$)이다. $q$가 크면 궤도가 단위구간에 촘촘히 놓이므로 시간 평균이 $\tfrac{1}{2}$에 가깝지만, 출발점에 따라 달라지는 것은 그대로이다.

**3.** $\tfrac{4}{6} = \tfrac{2}{3}$이므로 $q = 3$이다($6$이 아니다). $T_3(\tfrac{1}{4}) = \tfrac{3}{4}$이므로 $\operatorname{Av}_\infty f(\tfrac{1}{4}) = \tfrac{1}{3} + \tfrac{1}{4} = \tfrac{7}{12}$이다. 궤도는 $\tfrac{3}{12} \to \tfrac{11}{12} \to \tfrac{7}{12} \to \tfrac{3}{12}$이고 세 수의 평균은 $\tfrac{1}{3} \cdot \tfrac{21}{12} = \tfrac{7}{12}$이다.
:::

:::exercise[숫자의 평균과 점의 위치의 평균]
$b$가 $2$ 이상인 자연수이고 $T = T_b$라 하자. $f(x) = x$, $d(x) = \lfloor bx \rfloor$로 둔다. $d(T^{k}(x))$는 $x$의 $b$진 숫자를 차례로 준다.

1. 모든 $x \in [0, 1)$과 자연수 $n$에서
   $$
   \begin{aligned}
   &(b - 1) \operatorname{Av}_n f(x) \\
   &\ = \operatorname{Av}_n d(x) + \frac{T^n(x) - x}{n}
   \end{aligned}
   $$
   임을 보여라.
2. $(\operatorname{Av}_n f(x))$가 수렴하는 것과 $(\operatorname{Av}_n d(x))$가 수렴하는 것이 같은 말이고, 이때 $\operatorname{Av}_\infty d(x) = (b - 1) \operatorname{Av}_\infty f(x)$임을 보여라. 단순함수의 정리만으로 $\lambda$-거의 모든 $x$에서 $(\operatorname{Av}_n f(x))$가 수렴한다는 것을 얻어라.
3. $b = 10$, $x = \tfrac{1}{7}$일 때와 $b = 3$, $x = \tfrac{1}{13}$일 때 두 극한을 구하여라.
:::

:::solution
**1.** $x_k = T^k(x)$로 두자. $T$의 정의에서 $b x_k = d(x_k) + x_{k+1}$이다. $0 \le k \le n - 1$에 걸쳐 더하면
$$
\begin{aligned}
b \sum_{k=0}^{n-1} x_k &= \sum_{k=0}^{n-1} d(x_k) + \sum_{k=0}^{n-1} x_{k+1} \\
&= \sum_{k=0}^{n-1} d(x_k) + \sum_{k=0}^{n-1} x_k \\
&\quad + x_n - x_0
\end{aligned}
$$
이다. $\sum_{k=0}^{n-1} x_k$를 왼쪽으로 옮기고 $n$으로 나누면 된다.

**2.** $|T^n(x) - x| < 1$이므로 1번의 마지막 항은 $0$으로 수렴한다. $b - 1 \ne 0$이므로 한쪽이 수렴하면 다른 쪽도 수렴하고 극한의 관계도 나온다. $d$는 값이 $0, 1, \dots, b - 1$이고 $\{d = i\} = \bigl[\tfrac{i}{b}, \tfrac{i+1}{b}\bigr)$이므로 단순함수이다. [[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]의 (3)에 의해 $\lambda$-거의 모든 $x$에서 $(\operatorname{Av}_n d(x))$가 수렴하고, 따라서 $(\operatorname{Av}_n f(x))$도 수렴한다. $f$는 값이 무한히 많아 단순함수가 아니지만 $d$를 거치면 된다.

**3.** [[birkhoff-theorem-examples|시간 평균의 극한의 예]]의 (1)을 쓴다. $b = 10$이면 $\tfrac{1}{7}$의 궤도는 분자로 $1, 3, 2, 6, 4, 5$를 되풀이하고 숫자는 $1, 4, 2, 8, 5, 7$을 되풀이한다. $\operatorname{Av}_\infty d = \tfrac{27}{6} = \tfrac{9}{2}$, $\operatorname{Av}_\infty f = \tfrac{1}{6} \cdot \tfrac{21}{7} = \tfrac{1}{2}$이고 $\tfrac{9}{2} = 9 \cdot \tfrac{1}{2}$이다.

$b = 3$이면 $\tfrac{1}{13}$의 궤도는 $\tfrac{1}{13}, \tfrac{3}{13}, \tfrac{9}{13}$을, 숫자는 $0, 0, 2$를 되풀이한다. $\operatorname{Av}_\infty d = \tfrac{2}{3}$, $\operatorname{Av}_\infty f = \tfrac{1}{3} \cdot \tfrac{13}{13} = \tfrac{1}{3}$이고 $\tfrac{2}{3} = 2 \cdot \tfrac{1}{3}$이다.
:::

:::exercise[방문 비율이 정한 값 아래로 내려가지 않는 점]
$(X, \mathcal{A}, \mu, T)$가 보측계이고 $A \in \mathcal{A}$, $a$가 $0$ 이상인 실수라 하자. 자연수 $N$에 대하여 $E_N$을, $1 \le n \le N$인 어떤 $n$에서 $\operatorname{Av}_n \chi_A(x) < a$인 $x$ 전체의 집합이라 하자.

1. $\mu(A \cap E_N) \le a\,\mu(E_N)$임을 보여라.
2. 모든 자연수 $n$에서 $\operatorname{Av}_n \chi_A(x) \ge a$인 $x \in A$ 전체의 집합을 $G$라 하자. $a < \mu(A)$이면 $G$는 $\mu$-영집합이 아님을 보여라.
3. $X = \{0, 1, 2, 3, 4\}$에 고른 확률을 주고 $T$를 $0 \to 1 \to 2 \to 3 \to 4 \to 0$으로 정하자. $A = \{0, 2\}$, $a = \tfrac{2}{5}$, $N \ge 3$일 때 $E_N$을 구하여 1번을 확인하여라.
:::

:::solution
**1.** $f = a - \chi_A$로 두면 $\operatorname{Av}_n f = a - \operatorname{Av}_n \chi_A$이므로 $E_N = \{\operatorname{Av}^{*}_{N} f > 0\}$이다. [[maximal-ergodic-inequality|극대 에르고딕 부등식]]의 (1)에 의해
$$
\begin{aligned}
0 &\le \int_{E_N} (a - \chi_A)\,d\mu \\
&= a\,\mu(E_N) - \mu(A \cap E_N)
\end{aligned}
$$
이다.

**2.** $G$가 $\mu$-영집합이라 하자. $\mu(A) - a > 0$이므로 $\mathcal{A}$의 원소로 된 집합열 $(C_n)$으로서 $G \subseteq \bigcup_{n=1}^{\infty} C_n$이고 $\sum_{n=1}^{\infty} \mu(C_n) < \mu(A) - a$인 것이 있다([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (1)의 (i)). $E_N \subseteq E_{N+1}$이고 $A - G = \bigcup_{N=1}^{\infty} (A \cap E_N)$이다. $D_1 = A \cap E_1$, $N \ge 2$이면 $D_N = A \cap (E_N - E_{N-1})$로 두면 $(D_N)$은 서로소이고 합집합이 $A - G$이며, 1번에 의해 모든 $M$에서
$$
\begin{aligned}
\sum_{N=1}^{M} \mu(D_N) &= \mu(A \cap E_M) \\
&\le a\,\mu(E_M) \le a
\end{aligned}
$$
이다. $A$는 $D_N$들과 $C_n$들로 덮이므로, 둘을 번갈아 놓은 집합열에 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (i)을 쓰면
$$
\begin{aligned}
\mu(A) &\le \sum_{N=1}^{\infty} \mu(D_N) + \sum_{n=1}^{\infty} \mu(C_n) \\
&< a + (\mu(A) - a) = \mu(A)
\end{aligned}
$$
가 되어 모순이다.

**3.** $x \notin A$이면 $n = 1$에서 비율이 $0$이므로 $1, 3, 4 \in E_N$이다. $x = 2$이면 비율이 $1, \tfrac{1}{2}, \tfrac{1}{3}$으로 이어지므로 $N \ge 3$일 때 $2 \in E_N$이다. $x = 0$이면 $n = 1, \dots, 5$에서 비율이 $1, \tfrac{1}{2}, \tfrac{2}{3}, \tfrac{1}{2}, \tfrac{2}{5}$이다. $n = 5m + s$($m \ge 1$, $1 \le s \le 5$)이면 방문 횟수는 $2m$과 처음 $s$걸음의 횟수의 합이고, 처음 $s$걸음의 횟수가 $\tfrac{2}{5}s$ 이상이므로 비율은 언제나 $\tfrac{2}{5}$ 이상이다. 그러므로 $0 \notin E_N$이고 $E_N = \{1, 2, 3, 4\}$이다. $\mu(A \cap E_N) = \tfrac{1}{5} \le \tfrac{2}{5} \cdot \tfrac{4}{5} = \tfrac{8}{25}$이다.
:::

:::exercise[궤도를 따라 본 값의 커지는 빠르기]
$(X, \mathcal{A}, \mu, T)$가 보측계이고 $f$가 적분가능한 함수라 하자.

1. $\mu$-거의 모든 $x$에서 $\tfrac{1}{n} f(T^n(x))$가 $0$으로 수렴함을 보여라.
2. $x \in [0, 1)$과 자연수 $n$에 대하여, $x$의 이진 숫자에서 $n$번째 숫자 바로 뒤에 잇달아 나오는 $0$의 개수를 $L_n(x)$라 하자($0$만 끝없이 나오면 $\infty$로 둔다). $n$번째 이진 숫자는 $\lfloor 2\,T_2^{n-1}(x) \rfloor$이다. $\lambda$-거의 모든 $x$에서 $\tfrac{1}{n} L_n(x)$가 $0$으로 수렴함을 보여라.
3. $x = \sum_{i=0}^{\infty} 2^{-2^i}$에서는 $\tfrac{1}{n} L_n(x)$가 $0$으로 수렴하지 않음을 보여라.
:::

:::solution
**1.** $(n + 1) \operatorname{Av}_{n+1} f(x) = n \operatorname{Av}_n f(x) + f(T^n(x))$이므로
$$
\begin{aligned}
\frac{f(T^n(x))}{n} &= \frac{n+1}{n} \operatorname{Av}_{n+1} f(x) \\
&\quad - \operatorname{Av}_n f(x)
\end{aligned}
$$
이다. [[birkhoff-ergodic-theorem|버코프의 에르고딕 정리]]의 (1)에 의해 $\mu$-거의 모든 $x$에서 $(\operatorname{Av}_n f(x))$는 실수 $\operatorname{Av}_\infty f(x)$로 수렴한다. 그런 $x$에서 오른쪽은 $\operatorname{Av}_\infty f(x) - \operatorname{Av}_\infty f(x) = 0$으로 수렴한다.

**2.** $f(0) = 0$이고, 자연수 $j$에 대하여 $2^{-j} \le y < 2^{-(j-1)}$이면 $f(y) = j$라 하자. 이때 $j$는 $y$의 이진 숫자에서 처음으로 $1$이 나오는 자리이다. $0 < y < 1$에서 $f(y)$는 $y < 2^{-(j-1)}$인 자연수 $j$의 개수이므로, $j$번째 항이 $\chi_{[0,\,2^{-(j-1)})}$인 단순함수열은 $0$이 아닌 모든 점에서 합이 $f$이고 크기의 합이 $\sum_{j=1}^{\infty} 2^{-(j-1)} = 2$이다. $\{0\}$은 $\lambda$-영집합이므로 $f$는 적분가능하다.

$x$의 $n$번째 숫자 뒤의 숫자들은 $T_2^n(x)$의 숫자들이다. 그러므로 $T_2^n(x) \ne 0$이면 $L_n(x) = f(T_2^n(x)) - 1$이다. [[measure-preserving-map|보측변환]]의 (4)의 (iii)을 조건 "$x \ne 0$"에 쓰면, $\lambda$-거의 모든 $x$에서 모든 $n$에 대하여 $T_2^n(x) \ne 0$이다. 1번과 함께 $\lambda$-거의 모든 $x$에서
$$
\frac{L_n(x)}{n} = \frac{f(T_2^n(x))}{n} - \frac{1}{n}
$$
이 $0$으로 수렴한다.

**3.** 이 $x$의 이진 숫자는 $2^i$($i \ge 0$)번째 자리에서만 $1$이다. 이를 확인하자. $m$이 $0$ 이상인 정수일 때 $2^m x$에서 $2^i \le m$인 $i$의 항은 정수이다. $2^i > m$인 $i$의 항은 서로 다른 자연수 $l = 2^i - m$에 대한 $2^{-l}$이고, $m + l$이 $2$의 거듭제곱이 아닌 자연수 $l$이 있으므로 이 항들의 합은 $\sum_{l=1}^{\infty} 2^{-l} = 1$보다 작다. 따라서 $T_2^m(x)$는 이 항들의 합이다. $m = n - 1$로 두면, $n$이 $2$의 거듭제곱일 때 $l = 1$인 항 $\tfrac{1}{2}$이 있으므로 $T_2^{n-1}(x) \ge \tfrac{1}{2}$이다. $n$이 $2$의 거듭제곱이 아니면 $l \ge 2$인 항만 있고 그마저 빠진 것이 있으므로 $T_2^{n-1}(x) < \tfrac{1}{2}$이다. $n$번째 숫자는 앞의 경우에 $1$, 뒤의 경우에 $0$이다.

$n = 2^i$이면 그다음 $1$은 $2^{i+1} = 2n$번째 자리에 있으므로 $L_n(x) = n - 1$이다. 이런 $n$에서 $\tfrac{1}{n} L_n(x) = 1 - \tfrac{1}{n}$은 $1$로 다가가므로 $\tfrac{1}{n} L_n(x)$는 $0$으로 수렴하지 않는다. 2번의 예외인 영집합은 공집합이 아니다.
:::

:::exercise[같은 변환에 에르고딕인 두 확률]
$X$ 위의 집합대수 $\mathcal{A}$ 위에 서로 다른 두 확률 $\mu$, $\nu$가 있고, $T : X \to X$가 $(X, \mathcal{A}, \mu)$와 $(X, \mathcal{A}, \nu)$ 모두의 보측변환이며 두 쪽에서 모두 에르고딕이라 하자.

1. $T^{-1}(G) = G$인 $X$의 부분집합 $G$로서, $X - G$는 $\mu$-영집합이고 $G$는 $\nu$-영집합인 것이 있음을 보여라.
2. $0 < t < 1$이고 $\sigma(A) = t\,\mu(A) + (1 - t)\,\nu(A)$라 하자. $\sigma$는 $\mathcal{A}$ 위의 확률이고 $T$는 $(X, \mathcal{A}, \sigma)$의 보측변환이지만 에르고딕이 아님을 보여라.
3. $X = \{1, 2, 3, 4, 5\}$, $\mathcal{A} = \mathscr{P}(X)$이고 $T$가 $1 \to 2 \to 1$, $3 \to 4 \to 5 \to 4$로 정한 함수라 하자. $\mu(\{1\}) = \mu(\{2\}) = \tfrac{1}{2}$, $\nu(\{4\}) = \nu(\{5\}) = \tfrac{1}{2}$일 때 $B = \{1, 4, 5\}$를 써서 1번의 $G$를 구하여라.
:::

:::solution
**1.** $\mu \ne \nu$이므로 $\mu(B) \ne \nu(B)$인 $B \in \mathcal{A}$가 있다. $G$를 $\operatorname{Av}_n \chi_B(x)$가 $\mu(B)$로 수렴하는 $x$ 전체의 집합이라 하자. [[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]의 (1)에 의해 $x \in G$인 것과 $T(x) \in G$인 것은 같은 말이므로 $T^{-1}(G) = G$이다. [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)의 (b)에 의해 $X - G$는 $\mu$-영집합이다. 같은 정리를 $\nu$에 쓰면 $\nu$-거의 모든 $x$에서 $\operatorname{Av}_n \chi_B(x)$가 $\nu(B)$로 수렴한다. 극한은 하나뿐이고 $\nu(B) \ne \mu(B)$이므로 $G$의 점에서는 그렇지 않다. 따라서 $G$는 $\nu$-영집합이다.

**2.** $\sigma(X) = 1$이고 $\sigma$의 값은 $0$ 이상 $1$ 이하이다. (SP2)는 $\mu$와 $\nu$의 (SP2)에 $t$와 $1 - t$를 곱해 더한 것이고, $\sigma(T^{-1}(A)) = \sigma(A)$도 그렇다.

$T$가 $\sigma$에 대하여 에르고딕이라 하자. 1번의 $B$에 대하여 $\sigma$-거의 모든 $x$에서 $\operatorname{Av}_n \chi_B(x)$가 $\sigma(B)$로 수렴한다. $\mu(A) \le \tfrac{1}{t} \sigma(A)$이므로 $\sigma$-영 덮개열은 $\mu$-영 덮개열이고, $\sigma$-영집합은 $\mu$-영집합이다. 그러므로 $\mu$-거의 모든 $x$에서도 $\operatorname{Av}_n \chi_B(x)$가 $\sigma(B)$로 수렴한다. 한편 $\mu$-거의 모든 $x$에서 극한은 $\mu(B)$이다. 두 조건이 함께 성립하는 $x$가 있으므로([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (2)의 (iii)과 (4)의 (ii)) $\sigma(B) = \mu(B)$이다. 그러면 $(1 - t)(\nu(B) - \mu(B)) = 0$이 되어 $\mu(B) \ne \nu(B)$와 모순이다.

**3.** $\mu(B) = \tfrac{1}{2}$, $\nu(B) = 1$이다. $1$, $2$에서 출발하면 두 걸음에 한 번 $B$에 들르므로 방문 비율의 극한은 $\tfrac{1}{2}$이다. $4$, $5$에서는 늘 $B$에 있고, $3$에서는 첫 시각만 빼고 $B$에 있으므로 극한은 $1$이다. 따라서 $G = \{1, 2\}$이다. 확률이 두 쪽에서 모두 $0$인 점 $3$은 $X - G$에 든다.
:::

:::exercise[영집합을 버려도 고르지 않은 수렴]
$([0, 1), \mathcal{I}, \lambda)$에서 $T = T_2$이고 $f = \chi_{[0, 1/2)}$이라 하자.

1. 자연수 $n$에 대하여, $[0, 2^{-n})$에서 $\operatorname{Av}_n f = 1$이고 $[1 - 2^{-n}, 1)$에서 $\operatorname{Av}_n f = 0$임을 보여라.
2. $\operatorname{Av}_n f = 1$이면서 $\operatorname{Av}_{2n} f = \tfrac{1}{2}$인, 길이가 $4^{-n}$인 구간을 찾아라.
3. $E$가 $\lambda$-영집합이고 $h : [0, 1) \to \mathbb{R}$라 하자. 다음은 성립하지 않음을 보여라. "모든 양의 실수 $\varepsilon$에 대하여 자연수 $M$이 있어, $M$ 이상인 모든 $n$과 모든 $x \in [0, 1) - E$에서 $|\operatorname{Av}_n f(x) - h(x)| \le \varepsilon$이다."
:::

:::solution
**1.** $0 \le x < 2^{-n}$이면 $0 \le k \le n - 1$에서 $2^k x < 2^{k-n} \le \tfrac{1}{2}$이므로 $T^k(x) = 2^k x$이고 $f(T^k(x)) = 1$이다.

$1 - 2^{-n} \le x < 1$이고 $y = 1 - x$라 하면 $0 < y \le 2^{-n}$이다. $0 \le k \le n - 1$에서 $2^k x = 2^k - 2^k y$이고 $0 < 2^k y \le \tfrac{1}{2}$이므로 $T^k(x) = 1 - 2^k y \ge \tfrac{1}{2}$이다. 따라서 $f(T^k(x)) = 0$이다.

**2.** 처음 $n$개의 이진 숫자가 $0$이고 다음 $n$개가 $1$인 점을 모은
$$
K_n = \bigl[2^{-n} - 4^{-n},\ 2^{-n}\bigr)
$$
을 잡자. $x \in K_n$이면 1번에 의해 $\operatorname{Av}_n f(x) = 1$이다. 또 $T^n(x) = 2^n x \in [1 - 2^{-n}, 1)$이므로 $n \le k \le 2n - 1$에서 $f(T^k(x)) = 0$이다. 그러므로 $\operatorname{Av}_{2n} f(x) = \tfrac{n}{2n} = \tfrac{1}{2}$이다.

**3.** 성립한다고 하고 $\varepsilon = \tfrac{1}{5}$에 대한 $M$을 잡자. $n \ge M$이면 $2n \ge M$이므로 모든 $x \in [0, 1) - E$에서
$$
|\operatorname{Av}_n f(x) - \operatorname{Av}_{2n} f(x)| \le \tfrac{2}{5}
$$
이다. $\lambda(K_n) > 0$이므로 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (4)의 (ii)에 의해 $K_n - E$에 원소가 있고, 그 점에서 왼쪽은 $\tfrac{1}{2}$이다. 모순이다. [[birkhoff-ergodic-theorem|버코프의 에르고딕 정리]]의 (1)과 (2)의 (iii)에 의해 시간 평균은 $\lambda$-거의 모든 점에서, 또 $\lVert \cdot \rVert_1$로 수렴한다. 그러나 영집합을 버리고 고르게 수렴하게 할 수는 없다.
:::

:::exercise[1의 비율의 극한이 아무 값 가까이에나 있는 시프트]
$S = \{1, 2\}$이고, 글자 $1$이 $k$개 있는 길이 $n$인 낱말 $u$에서 $p(u) = \tfrac{k!\,(n-k)!}{(n+1)!}$이라 하자. 단원 1, 2의 연습문제에서 본 대로 $p$는 정상인 일관된 함수이고, $p$가 정하는 확률 $\mu$에서 처음 $n$글자 가운데 $1$이 정확히 $k$개일 확률은 $0 \le k \le n$인 모든 $k$에서 $\tfrac{1}{n+1}$이다. $T = \operatorname{shift}$이고 $h = \operatorname{Av}_\infty \chi_{[1]}$이라 하자.

$c$는 실수, $r$은 양의 실수이고 $0 \le c - r$, $c + r \le 1$이라 하자. 실수 $t$에서 $\varphi(t) = \max\{0,\ r - |t - c|\}$로 정한다.

1. $w_n = \operatorname{Av}_n \chi_{[1]}$이라 하자. $\varphi \circ h$가 적분가능하고 $\int \varphi \circ w_n\,d\mu$가 $\int \varphi \circ h\,d\mu$로 수렴함을 보여라.
2. $\int \varphi \circ h\,d\mu = r^2$임을 보여라.
3. $\{x : |h(x) - c| < r\}$은 $\mu$-영집합이 아님을 보여라. $\mu$-거의 모든 $x$에서 $h(x) = c_0$인 실수 $c_0$이 있는가?
:::

:::solution
**1.** $w_n$은 단순함수이다. [[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]의 (4)에 의해 $h$는 적분가능하고 $\lVert w_n - h \rVert_1$은 $0$으로 수렴한다. $\varphi \circ h$는 $\max\{0,\ r - |h - c|\}$이므로 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (3)의 (i), (ii)에 의해 적분가능하다. 모든 실수 $s$, $t$에서
$$
\begin{aligned}
|\varphi(s) - \varphi(t)| &\le \bigl| |s - c| - |t - c| \bigr| \\
&\le |s - t|
\end{aligned}
$$
이므로, 두 적분의 차의 절댓값은 $\lVert w_n - h \rVert_1$ 이하이고 $0$으로 수렴한다.

**2.** $w_n$은 $0 \le k \le n$인 $k$마다 값 $\tfrac{k}{n}$을 확률 $\tfrac{1}{n+1}$로 가지므로
$$
\begin{aligned}
&\int \varphi \circ w_n\,d\mu \\
&\ = \frac{1}{n+1} \sum_{k=0}^{n} \varphi\Bigl(\frac{k}{n}\Bigr) \\
&\ = \frac{\varphi(0)}{n+1} + \frac{n}{n+1} \cdot \frac{1}{n} \sum_{k=1}^{n} \varphi\Bigl(\frac{k}{n}\Bigr)
\end{aligned}
$$
이다. $\varphi$는 연속함수이므로 $[0, 1]$에서 리만 적분가능하고([[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)), $\tfrac{1}{n} \sum_{k=1}^{n} \varphi(\tfrac{k}{n})$은 [[uniform-riemann-sums|균등 분할의 리만 합]]의 (2)에 의해 $\int_0^1 \varphi$로 수렴한다. $[c - r, c + r] \subseteq [0, 1]$이고 $\varphi$는 이 구간 밖에서 $0$이므로
$$
\begin{aligned}
\int_0^1 \varphi &= \int_{c-r}^{c} (r - c + t)\,dt \\
&\quad + \int_{c}^{c+r} (r + c - t)\,dt \\
&= \frac{r^2}{2} + \frac{r^2}{2} = r^2
\end{aligned}
$$
이다. 1번에 의해 $\int \varphi \circ h\,d\mu = r^2$이다.

**3.** $\varphi(h(x)) \ne 0$인 것은 $|h(x) - c| < r$인 것과 같다. 이 집합이 $\mu$-영집합이라면 $\mu$-거의 모든 $x$에서 $\varphi(h(x)) = 0$이고 적분이 $0$이 되어 $r^2 > 0$과 모순이다.

이런 $c_0$은 없다. $c = \tfrac{1}{4}$과 $c = \tfrac{3}{4}$에서 $r = \tfrac{1}{4}$로 두면, $\bigl\{|h - \tfrac{1}{4}| < \tfrac{1}{4}\bigr\}$과 $\bigl\{|h - \tfrac{3}{4}| < \tfrac{1}{4}\bigr\}$은 서로소이고 둘 다 $\mu$-영집합이 아니다. $\mu$-거의 모든 $x$에서 $h(x) = c_0$이라면 두 집합 가운데 적어도 하나는 $\{x : h(x) \ne c_0\}$에 포함되어 $\mu$-영집합이어야 하므로 모순이다. 처음 글자들의 $1$의 비율은 거의 모든 열에서 수렴하지만, 그 극한은 열마다 다르고 단위구간의 어느 부분에도 치우치지 않는다.
:::
