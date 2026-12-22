---
title: 디리클레 급수의 곱
title_en: Product of Dirichlet Series
aliases: [디리클레 곱의 디리클레 급수, 디리클레 급수의 곱셈 정리, product of two Dirichlet series]
kind: theorem
field: number-theory
msc: ["11M41", "40G99"]
level: undergrad
summary: "실수 c 에서 절댓값의 급수가 수렴하는 두 산술함수의 디리클레 급수를 곱하면, 실수부가 c 이상인 모든 점에서 디리클레 곱의 디리클레 급수가 된다. 부분합의 곱과 디리클레 곱의 부분합의 차를 두 꼬리의 합으로 누르는 부등식도 함께 증명한다."
requires: [arithmetic-function, dirichlet-convolution, divisor-pairs, dirichlet-series, complex-power-of-a-positive-real, floor-function, square-root-exists, complex-field, modulus-of-complex-number, complex-finite-sum, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, rearranging-sums-over-hyperbola-region, sum-of-a-series, absolute-convergence-of-complex-series, complex-series, convergence-of-complex-sequences, limit-laws-for-complex-sequences, limit-of-sequence, archimedean-property, order-properties-of-reals, real-power, mobius-function, cauchy-product-of-complex-series, divisor-functions]
proof: full
sources:
  - ref: mathlib4-zeta
    loc: "파일 머리의 설명과 LSeriesHasSum.convolution, LSeries_convolution', LSeries_convolution, LSeriesSummable.convolution, Convolution.lean:13–24, 139–168; 산술함수로 적은 LSeriesHasSum_mul, LSeries_mul', LSeries_mul, LSeriesSummable_mul, 184–208"
    checked: original
    note: "출처는 복소수열 f, g 의 L-series 가 s 에서 절대수렴하면 디리클레 합성곱의 L-series 도 그렇고 합은 두 합의 곱이라는 것을 진술한다. (1)과 (2)가 실숫값인 산술함수에서의 같은 내용이다. 184–208줄은 복소숫값 산술함수의 곱으로 같은 것을 다시 적는다. 출처의 증명은 두 합의 곱을 모든 순서쌍에 걸친 합으로 바꾼 뒤 km = n 인 쌍끼리 묶는 것이다. 이 항목은 순서쌍 전체에 걸친 무한 합을 쓰지 않고 유한 합의 차를 (3)의 부등식으로 누른다."
  - ref: veklych-nonvanishing-real-characters
    loc: "'Multiplying for Re s > 1 …' 로 시작하는 문단, p. 1"
    checked: original
    note: "출처는 ζ(s) 와 L(s, χ) 의 절대수렴하는 디리클레 급수를 Re s > 1 에서 곱해 계수가 1 과 χ 의 디리클레 합성곱인 디리클레 급수를 얻는다고 쓰고, 곱의 정리 자체는 진술하거나 증명하지 않는다. (2)를 쓰는 예이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
산술함수는 [[arithmetic-function|산술함수와 곱셈적 함수]], 디리클레 곱 $f \ast g$는 [[dirichlet-convolution|디리클레 곱]]의 것이다. 디리클레 급수와 "실수 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴한다"는 말은 [[dirichlet-series|디리클레 급수]]의 것이고, 자연수 $n$과 복소수 $s$에 대한 $n^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다.

$f$, $g$를 산술함수, $c$를 실수라 하고, $c$에서 $\sum |f(n)|\,n^{-c}$과 $\sum |g(n)|\,n^{-c}$이 수렴한다고 하자.
$$
\begin{aligned}
A &= \sum_{n=1}^{\infty} |f(n)|\,n^{-c}, \\
B &= \sum_{n=1}^{\infty} |g(n)|\,n^{-c}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (디리클레 곱의 절대수렴) $\sum |(f \ast g)(n)|\,n^{-c}$이 수렴하고
   $$
   \sum_{n=1}^{\infty} |(f \ast g)(n)|\,n^{-c} \le AB
   $$
   이다.
2. (**디리클레 급수의 곱**) $c \le \operatorname{Re} s$인 모든 복소수 $s$에서 $f$, $g$, $f \ast g$의 디리클레 급수는 절대수렴하고
   $$
   \begin{aligned}
   &\Bigl( \sum_{n=1}^{\infty} f(n)\,n^{-s} \Bigr) \Bigl( \sum_{n=1}^{\infty} g(n)\,n^{-s} \Bigr) \\
   &\quad = \sum_{n=1}^{\infty} (f \ast g)(n)\,n^{-s}
   \end{aligned}
   $$
   이다.
3. (부분합의 차) $c \le \operatorname{Re} s$이고 $N$이 자연수이며 $K = \lfloor \sqrt{N} \rfloor$이면
   $$
   \begin{aligned}
   &\Bigl| \Bigl( \sum_{n=1}^{N} f(n)\,n^{-s} \Bigr) \Bigl( \sum_{n=1}^{N} g(n)\,n^{-s} \Bigr) \\
   &\qquad - \sum_{n=1}^{N} (f \ast g)(n)\,n^{-s} \Bigr| \\
   &\quad \le B \sum_{n=K+1}^{\infty} |f(n)|\,n^{-c} \\
   &\qquad + A \sum_{n=K+1}^{\infty} |g(n)|\,n^{-c}
   \end{aligned}
   $$
   이다.
:::

:::english
Arithmetic functions and the Dirichlet convolution $f \ast g$ are those of their own entries. Dirichlet series and the phrase "$\sum |f(n)|\,n^{-c}$ converges at the real number $c$" are those of the entry on Dirichlet series, and $n^{-s}$ for a natural number $n$ and a complex number $s$ is that of the entry on complex powers of a positive real number. $\lfloor x \rfloor$ is the floor, and square roots are those of the entry on the existence of square roots.

Let $f$, $g$ be arithmetic functions and $c$ a real number, and suppose that $\sum |f(n)|\,n^{-c}$ and $\sum |g(n)|\,n^{-c}$ converge at $c$. Put
$$
\begin{aligned}
A &= \sum_{n=1}^{\infty} |f(n)|\,n^{-c}, \\
B &= \sum_{n=1}^{\infty} |g(n)|\,n^{-c}.
\end{aligned}
$$
The following hold.

1. (Absolute convergence for the convolution) $\sum |(f \ast g)(n)|\,n^{-c}$ converges and
   $$
   \sum_{n=1}^{\infty} |(f \ast g)(n)|\,n^{-c} \le AB.
   $$
2. (**Product of Dirichlet series**) For every complex number $s$ with $c \le \operatorname{Re} s$, the Dirichlet series of $f$, $g$ and $f \ast g$ converge absolutely and
   $$
   \begin{aligned}
   &\Bigl( \sum_{n=1}^{\infty} f(n)\,n^{-s} \Bigr) \Bigl( \sum_{n=1}^{\infty} g(n)\,n^{-s} \Bigr) \\
   &\quad = \sum_{n=1}^{\infty} (f \ast g)(n)\,n^{-s}.
   \end{aligned}
   $$
3. (Difference of partial sums) If $c \le \operatorname{Re} s$, $N$ is a natural number and $K = \lfloor \sqrt{N} \rfloor$, then
   $$
   \begin{aligned}
   &\Bigl| \Bigl( \sum_{n=1}^{N} f(n)\,n^{-s} \Bigr) \Bigl( \sum_{n=1}^{N} g(n)\,n^{-s} \Bigr) \\
   &\qquad - \sum_{n=1}^{N} (f \ast g)(n)\,n^{-s} \Bigr| \\
   &\quad \le B \sum_{n=K+1}^{\infty} |f(n)|\,n^{-c} \\
   &\qquad + A \sum_{n=K+1}^{\infty} |g(n)|\,n^{-c}.
   \end{aligned}
   $$
:::

## 직관

두 디리클레 급수를 형식적으로 곱하면 항 $f(a)g(b)\,a^{-s} b^{-s} = f(a)g(b)\,(ab)^{-s}$이 순서쌍 $(a, b)$마다 하나씩 나옵니다. $ab$가 같은 쌍끼리 모으면 $n^{-s}$의 계수는 $ab = n$인 쌍에 걸친 $f(a)g(b)$의 합, 곧 $(f \ast g)(n)$입니다. 디리클레 곱은 이 계산에 꼭 맞는 연산입니다.

멱급수를 곱할 때는 $a + b$가 같은 쌍끼리 모으고, 그 결과가 [[cauchy-product-of-complex-series|복소 급수의 코시 곱]]입니다. 디리클레 급수에서는 $ab$가 같은 쌍끼리 모읍니다. 묶는 방법이 다르므로 코시 곱에 관한 정리를 그대로 쓸 수 없습니다.

증명할 것은 유한 합으로 말하면 이렇습니다. 부분합 두 개의 곱은 $1 \le a, b \le N$인 정사각형 위의 합이고, $f \ast g$의 부분합은 그 가운데 $ab \le N$인 쌍, 곧 쌍곡선 아래의 합입니다. 둘의 차는 정사각형 안에서 쌍곡선 위에 있는 쌍의 합입니다. 그런 쌍은 $a$와 $b$ 가운데 적어도 하나가 $\sqrt{N}$보다 큽니다. 그래서 차는 두 급수의 꼬리로 눌리고, $N$이 커지면 꼬리는 $0$으로 갑니다.

## 증명

"급수 (n)"은 [[dirichlet-series|디리클레 급수]]의, "묶기 (n)"은 [[rearranging-sums-over-hyperbola-region|곱이 x 이하인 쌍 위의 복소수 합]]의, "유한합 (n)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 번호입니다. $0 \le x$인 실수 $x$에 대한 $H(x) = \{(a, b) \in \mathbb{N} \times \mathbb{N} : ab \le x\}$와 $\operatorname{Div}_2(n)$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것입니다.

:::idea
$t(a, b) = f(a)g(b)(ab)^{-s}$으로 두면, 부분합 두 개의 곱은 $\{1, \dots, N\} \times \{1, \dots, N\}$ 위의 $t$의 합이고 $f \ast g$의 부분합은 $H(N)$ 위의 $t$의 합이다. 남는 쌍은 $ab > N$이므로 $a > K$이거나 $b > K$이고, 그 합은 꼬리로 눌린다. (1)은 절댓값으로 같은 계산을 하여 $H(N)$ 위의 합을 정사각형 위의 합으로 누른 것이다.
:::

:::hint
$ab > N$이고 $a \le K$, $b \le K$일 수 있는지 $K \cdot K \le N$으로 확인해 본다.
:::

:::proof
**준비.** $s$를 $c \le \operatorname{Re} s$인 복소수, $N$을 자연수라 하고 $Q = \{1, \dots, N\} \times \{1, \dots, N\}$으로 둔다. 묶기 (1)의 (i)과 $\lfloor N \rfloor = N$에 의해 $(a, b) \in H(N)$이면 $a \le N$이고 $b \le N$이므로 $H(N) \subseteq Q$이다. 자연수 $a$, $b$에 대하여
$$
\begin{aligned}
t(a, b) &= f(a)\,g(b)\,(ab)^{-s}, \\
\tau(a, b) &= |f(a)|\,a^{-c} \cdot |g(b)|\,b^{-c}
\end{aligned}
$$
으로 둔다. $\tau$는 $0$ 이상인 실숫값이다. [[complex-power-of-a-positive-real]]의 (3)의 (ii)에 의해 $(ab)^{-s} = a^{-s} b^{-s}$이고, 그 (2)에 의해 $|a^{-s}| \le a^{-c}$, $|b^{-s}| \le b^{-c}$이므로
$$
|t(a, b)| \le \tau(a, b)
$$
이다. 또 $n$이 자연수이고 $(a, b) \in \operatorname{Div}_2(n)$이면 $ab = n$이므로 $t(a, b) = f(a)g(b)\,n^{-s}$이고, [[real-power]]의 (4)의 (iv)에 의해 $\tau(a, b) = |f(a)|\,|g(b)|\,n^{-c}$이다.

**1의 증명.** [[dirichlet-convolution]]의 정의와 [[sum-over-a-finite-set]]의 (4)의 (iii), (i)에 의해 모든 자연수 $n$에서
$$
\begin{aligned}
&|(f \ast g)(n)|\,n^{-c} \\
&\quad \le \sum_{(a, b) \in \operatorname{Div}_2(n)} |f(a)|\,|g(b)|\,n^{-c} \\
&\quad = \sum_{(a, b) \in \operatorname{Div}_2(n)} \tau(a, b)
\end{aligned}
$$
이다. $n = 1, \dots, N$에 걸쳐 더하고 [[divisor-pairs]]의 (5)를 $x = N$으로 쓰면
$$
\begin{aligned}
&\sum_{n=1}^{N} |(f \ast g)(n)|\,n^{-c} \\
&\quad \le \sum_{(a, b) \in H(N)} \tau(a, b) \\
&\quad \le \sum_{(a, b) \in Q} \tau(a, b)
\end{aligned}
$$
이다. 마지막 부등식은 $H(N) \subseteq Q$이고 $0 \le \tau$라는 것과 [[sum-over-a-finite-set]]의 (5)의 (iii)이다. 그 (8)과 (2)의 (i)에 의해 마지막 합은
$$
\Bigl( \sum_{a=1}^{N} |f(a)|\,a^{-c} \Bigr) \Bigl( \sum_{b=1}^{N} |g(b)|\,b^{-c} \Bigr)
$$
이고, 두 부분합은 $0$ 이상이며 각각 $A$, $B$ 이하이므로([[sum-of-a-series]]의 (4)의 (ii)) 이 곱은 $AB$ 이하이다. 곧 $0$ 이상인 항 $|(f \ast g)(n)|\,n^{-c}$의 모든 부분합이 $AB$ 이하이므로, 같은 (4)의 (ii)에 의해 그 급수는 수렴하고 합은 $AB$ 이하이다.

**3의 증명.** 준비의 $s$, $N$, $Q$, $t$, $\tau$를 쓰고
$$
\begin{aligned}
F_N &= \sum_{n=1}^{N} f(n)\,n^{-s}, \\
G_N &= \sum_{n=1}^{N} g(n)\,n^{-s}, \\
S_N &= \sum_{n=1}^{N} (f \ast g)(n)\,n^{-s}
\end{aligned}
$$
으로 둔다.

(가) $S_N$은 $H(N)$ 위의 $t$의 합이다. 유한합 (6)의 (i)에 의해 모든 자연수 $n$에서
$$
\begin{aligned}
&\sum_{(a, b) \in \operatorname{Div}_2(n)} t(a, b) \\
&\quad = \Bigl( \sum_{(a, b) \in \operatorname{Div}_2(n)} f(a)\,g(b) \Bigr) n^{-s} \\
&\quad = (f \ast g)(n)\,n^{-s}
\end{aligned}
$$
이다. 가운데 줄의 합은 실수 항의 합을 복소수로 읽은 것이고, 유한합 (5)의 (i)을 $\iota$에 써서 실수의 합과 같다. 따라서 묶기 (1)의 (ii)의 첫 등식을 $x = N$으로 쓰면 $S_N = \sum_{(a, b) \in H(N)} t(a, b)$이다.

(나) $F_N G_N$은 $Q$ 위의 $t$의 합이다. $t(a, b) = f(a)\,a^{-s} \cdot g(b)\,b^{-s}$이므로 유한합 (10)과 (2)의 (i)에서 나온다.

(다) $H(N) \subseteq Q$이므로 $R = Q - H(N)$으로 두면 유한합 (7)의 (ii)에 의해
$$
F_N G_N - S_N = \sum_{(a, b) \in R} t(a, b)
$$
이다. 유한합 (2)의 (iii)과 [[complex-finite-sum]]의 (7)에 의해 오른쪽의 절댓값은 $\sum_{(a, b) \in R} |t(a, b)|$ 이하이고, 따라서 $\sum_{(a, b) \in R} \tau(a, b)$ 이하이다.

(라) $R$의 쌍을 두 집합으로 덮는다. 묶기 (2)의 (i)에 의해 $K$는 자연수이고 $K \cdot K \le N$, $K \le N$이다. $(a, b) \in R$이면 $ab > N$이다. $a \le K$이고 $b \le K$이면 $ab \le K \cdot K \le N$이 되어 어긋나므로, $a > K$이거나 $b > K$이다. 따라서
$$
\begin{aligned}
U &= \{(a, b) \in Q : a > K\}, \\
V &= \{(a, b) \in Q : b > K\}
\end{aligned}
$$
로 두면 $R \subseteq U \cup V$이다. $0 \le \tau$이고 $U \cup V$는 서로소인 $U$와 $V - U$의 합집합이므로, [[sum-over-a-finite-set]]의 (5)의 (i)과 (iii)에 의해
$$
\begin{aligned}
&\sum_{(a, b) \in R} \tau(a, b) \\
&\quad \le \sum_{(a, b) \in U} \tau(a, b) + \sum_{(a, b) \in V} \tau(a, b)
\end{aligned}
$$
이다. $a > K$이고 $b > K$인 쌍은 두 합에 모두 들어 있다. 위로 누르는 데에는 두 번 세어도 상관없다.

(마) $U = \{K + 1, \dots, N\} \times \{1, \dots, N\}$이므로($K = N$이면 공집합이다) (1)의 증명과 같이
$$
\begin{aligned}
&\sum_{(a, b) \in U} \tau(a, b) \\
&\quad = \Bigl( \sum_{a=K+1}^{N} |f(a)|\,a^{-c} \Bigr) \\
&\qquad \cdot \Bigl( \sum_{b=1}^{N} |g(b)|\,b^{-c} \Bigr) \\
&\quad \le B \sum_{n=K+1}^{\infty} |f(n)|\,n^{-c}
\end{aligned}
$$
이다. 마지막 부등식은 [[sum-of-a-series]]의 (4)의 (ii)를 꼬리와 $B$의 급수에 쓴 것이다. $f$와 $g$, $a$와 $b$의 역할을 바꾸면 $\sum_{(a, b) \in V} \tau(a, b) \le A \sum_{n=K+1}^{\infty} |g(n)|\,n^{-c}$이다. (다), (라)와 합하면 (3)이다.

**2의 증명.** 급수 (1)을 $f$, $g$에 쓰고, (1)에 의해 $f \ast g$에도 쓰면 $s$에서 세 디리클레 급수가 절대수렴한다. 합을 차례로 $F$, $G$, $S$라 하면 $(F_N)$, $(G_N)$, $(S_N)$은 $F$, $G$, $S$로 수렴하고, [[limit-laws-for-complex-sequences]]의 (1), (2)에 의해 $N$번째 항이 $F_N G_N - S_N$인 복소수열은 $FG - S$로 수렴한다. 이 극한이 $0$임을 보이면 된다.

자연수 $k$에 대하여
$$
\begin{aligned}
\rho_k = {}& B \sum_{n=k+1}^{\infty} |f(n)|\,n^{-c} \\
&+ A \sum_{n=k+1}^{\infty} |g(n)|\,n^{-c}
\end{aligned}
$$
으로 둔다. [[sum-of-a-series]]의 (2)에 의해 $\sum_{n=k+1}^{\infty} |f(n)|\,n^{-c}$은 $A$에서 $k$번째 부분합을 뺀 것이므로 $k$가 커질 때 $0$으로 수렴하고, $g$의 꼬리도 그렇다. 따라서 $(\rho_k)$는 $0$으로 수렴한다. $\varepsilon > 0$이라 하자. 자연수 $M$이 있어 $k \ge M$인 모든 $k$에서 $\rho_k < \varepsilon$이다. $N \ge M \cdot M$이면 $M \le \sqrt{N}$이므로([[square-root-exists]]의 (2)) [[floor-function]]의 (1)의 (i)에 의해 $M \le \lfloor \sqrt{N} \rfloor$이고, (3)에 의해 $|F_N G_N - S_N| \le \rho_{\lfloor \sqrt{N} \rfloor} < \varepsilon$이다. 곧 $F_N G_N - S_N$은 $0$으로 수렴하고, [[convergence-of-complex-sequences]]의 (2)에 의해 $FG - S = 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$N = 4$에서 남는 쌍 세기]
$N = 4$이면 $K = 2$이고 $Q$의 쌍은 $16$개입니다. $ab \le 4$인 쌍은 $a = 1$일 때 $4$개, $a = 2$일 때 $2$개, $a = 3$과 $a = 4$일 때 $1$개씩 모두 $8$개입니다. 남는 $8$개는 $(2, 3)$, $(2, 4)$, $(3, 2)$, $(3, 3)$, $(3, 4)$, $(4, 2)$, $(4, 3)$, $(4, 4)$이고, 모두 $a > 2$이거나 $b > 2$입니다. $(3, 3)$, $(3, 4)$, $(4, 3)$, $(4, 4)$의 네 쌍은 $U$와 $V$에 모두 들어 있습니다. $(1, 3)$처럼 $U \cup V$에 들지만 $ab \le 4$인 쌍도 있으므로 $R$은 $U \cup V$와 같지 않습니다.
:::

:::example[$\mathbf{1}$의 디리클레 급수의 제곱]
$f = g = \mathbf{1}$이면 [[dirichlet-series|디리클레 급수]]의 (2)에 의해 $1 < c$인 모든 $c$에서 가정이 성립합니다. $(\mathbf{1} \ast \mathbf{1})(n) = \sum_{d \mid n} 1$은 [[divisor-functions|약수의 개수와 합]]의 약수의 개수 $d(n)$입니다. 따라서 $\operatorname{Re} s > 1$에서
$$
\Bigl( \sum_{n=1}^{\infty} n^{-s} \Bigr)^2 = \sum_{n=1}^{\infty} d(n)\,n^{-s}
$$
입니다. $n = 1, \dots, 6$에서 $d(n)$은 $1, 2, 2, 3, 2, 4$입니다.
:::

:::counterexample[계수를 값마다 곱하면 두 합의 곱이 나오지 않는 경우]
$f(1) = f(2) = 1$이고 $n \ge 3$에서 $f(n) = 0$이라 합시다. $f$의 디리클레 급수의 합은 $1 + 2^{-s}$이고 그 제곱은 $1 + 2 \cdot 2^{-s} + 4^{-s}$입니다. $(f \ast f)(1) = 1$, $(f \ast f)(2) = 2$, $(f \ast f)(4) = 1$이고 나머지 값은 $0$이므로 (2)와 맞습니다. 값이 $f(n)f(n)$인 산술함수는 $f$와 같은 함수이고 그 디리클레 급수의 합은 $1 + 2^{-s}$입니다. $s = 0$에서 $f$의 합의 제곱은 $4$이고 이 합은 $2$이므로 다릅니다.
:::

:::counterexample[곱의 급수는 절대수렴하지만 인수의 급수는 발산하는 경우]
[[mobius-function|뫼비우스 함수]] $\mu$에 대하여 $\mathbf{1} \ast \mu = \mathbf{e}$이고, $\mathbf{e}$의 디리클레 급수는 모든 $s$에서 절대수렴하며 합이 $1$입니다. 그러나 $s = 0$에서 $\mathbf{1}$의 디리클레 급수는 모든 항이 $1$이므로 발산합니다. $f \ast g$의 급수가 수렴한다는 것에서 $f$나 $g$의 급수가 수렴한다는 것을 얻을 수 없고, 이 $s$에서는 (2)의 왼쪽이 정해지지 않습니다.
:::

## 확인 질문

:::check[$N = 1$이면 (3)은 무엇을 말하는가?]
$F_1 G_1 = f(1)g(1) = (f \ast g)(1) = S_1$이므로 왼쪽은 $0$입니다. 이때 $K = 1 = N$이어서 $U$와 $V$는 공집합이고, 남는 쌍이 없습니다. 오른쪽은 $n \ge 2$에서의 두 꼬리로 만든 $0$ 이상인 수이므로 부등식이 성립합니다.
:::

:::check[(2)의 증명에서 두 급수의 절대수렴은 어디에 쓰이는가?]
$R$ 위의 $t$의 합을 $\tau$의 합으로 누르고, 그것을 꼬리와 $A$, $B$의 곱으로 누르는 곳에 쓰입니다. $R$의 쌍은 $N$이 커질수록 많아지므로, 항들이 서로 지운다는 것을 쓰지 않고 크기의 합만으로 작다는 것을 보이려면 $|f(n)|\,n^{-c}$과 $|g(n)|\,n^{-c}$의 꼬리가 $0$으로 가야 합니다.
:::
