---
title: 등차수열의 메르텐스 제2 정리
title_en: Mertens' Second Theorem in Arithmetic Progressions
aliases: [등차수열 속의 소수의 역수의 합, 한 잉여류의 소수의 역수의 합과 로그의 로그, "Mertens' second theorem in arithmetic progressions", reciprocals of primes in an arithmetic progression]
kind: theorem
field: number-theory
msc: ["11N13", "11N05"]
level: undergrad
summary: 자연수 q 와 q 와 서로소인 정수 a 에서, N 이하이고 법 q 로 a 와 합동인 소수의 역수의 합과 ln ln N/φ(q) 의 차를 유한 합의 등식으로 쓰고, 두 급수로 정한 상수 β_{q,a} 에 대해 그 차와 β_{q,a} 의 거리가 (2C(q) + 1/(2φ(q)))/ln N 보다 작다는 것을 증명한다. 따라서 그 차는 β_{q,a} 로 수렴한다. 증명은 메르텐스의 제2 정리와 같은 소수 위의 부분합 공식에 등차수열의 메르텐스 제1 정리를 넣은 것이다. q = 1 이면 β_{1,a} 는 메르텐스의 제2 정리의 상수 B 이다.
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, congruence-modulo-n, greatest-common-divisor, euler-phi-function, natural-logarithm, laws-of-logarithm, absolute-value, triangle-inequality, sequence, limit-of-sequence, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, sum-of-a-series, sum-over-a-finite-set, prime-number, prime-counting, summation-by-parts-over-primes, mertens-second-theorem, mertens-first-theorem-in-arithmetic-progressions]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 2.3절 'The First Grossehilfsatz' 의 Example 2 와 Theorem 6, (2.3.4)–(2.3.5) (pp. 6–7)
    checked: original
    note: "출처의 Example 2 는 a(r) 를 r 이 소수 p 일 때 ln p/p, 아닐 때 0 으로, f(r) = 1/ln r 로 두어 적분 꼴 부분합으로 Σ_{p⩽x} 1/p 를 A(x)/ln x 와 A(t)/(t(ln t)²) 의 적분으로 옮기고, Theorem 6 은 그 결과로 Σ_{p⩽x} 1/p = ln ln x + B + δ, |δ| < 4/ln x 를 진술한다. 이 항목의 (2)는 같은 대입에서 a(r) 를 법 q 로 a 와 합동인 소수에만 남긴 것을 소수 위의 이산 부분합 공식으로 한 것이고, A(t) 의 자리에 등차수열의 메르텐스 제1 정리의 합이, 주된 항 ln t 의 자리에 ln t/φ(q) 가 온다. 오차 상수 2C(q) + 1/(2φ(q)) 는 이 사이트가 정한 것이다."
  - ref: metamath-set-mm
    loc: "set.mm:415404, rplogsum"
    checked: original
    note: "출처의 rplogsum(415404)은 법 N 으로 A 와 합동인 소수 p ≤ x 위의 log p/p 의 합에 φ(N) 을 곱하고 log x 를 뺀 것이 O(1) 이라는 정리이고, 주석은 Shapiro 의 책의 Equation 9.4.3 이라 적는다. Shapiro 의 번호는 set.mm 의 주석이 적는 것이고 확인하지 않았다. 이 항목의 증명은 그 정리에 해당하는 등차수열의 메르텐스 제1 정리의 (3)을 부분합 공식에 넣는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Stein Thm 1.2.7 에 a ≠ 0 이 없다는 것과 끝자리별 소수의 개수를 다시 확인"
updated: 2026-12-17
---

:::statement
$q$는 자연수이고 $a$는 $\gcd(a, q) = 1$인 정수이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]], 합동은 [[congruence-modulo-n|합동]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 한 잉여류의 소수 위의 합 $\sum_{p \le x,\ p \equiv a \pmod q}$와 상수 $C(q)$는 [[mertens-first-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제1 정리]]의 것이다. 실수의 유한 합 $\sum_{n=2}^{N-1}$과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 급수의 합 $\sum_{n=m}^{\infty}$, $n \ge m$에서 정해진 항의 급수와 그 항을 1부터 다시 번호 붙인 수열은 [[sum-of-a-series|급수의 합]]의 것이며, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다.

정수 $n \ge 2$에 대하여
$$
\begin{aligned}
R_a(n) &= \sum_{\substack{p \le n \\ p \equiv a \pmod q}} \frac{\ln p}{p} - \frac{\ln n}{\varphi(q)}
\end{aligned}
$$
로 두고, $w_n$, $u_n$, $v_n$은 [[mertens-second-theorem|메르텐스의 제2 정리]]와 같은 식
$$
\begin{aligned}
w_n &= \frac{1}{\ln n} - \frac{1}{\ln(n + 1)}, \\
u_n &= 1 - \frac{\ln n}{\ln(n + 1)}, \\
v_n &= \ln \ln(n + 1) - \ln \ln n
\end{aligned}
$$
으로 둔다. 이름 $R_a(n)$, $w_n$, $u_n$, $v_n$은 이 진술 안에서 쓰는 이름이다. 다음이 성립한다.

1. (제1 정리의 나머지) 정수 $n \ge 2$에서 $|R_a(n)| < C(q)$이다.
2. (유한 합의 등식) 정수 $N \ge 2$에서
   $$
   \begin{aligned}
   &\sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p} - \frac{\ln \ln N}{\varphi(q)} \\
   &\quad = \frac{1}{\varphi(q)} \Bigl( 1 - \ln \ln 2 \\
   &\qquad\quad - \sum_{n=2}^{N-1} (v_n - u_n) \Bigr) \\
   &\qquad + \frac{R_a(N)}{\ln N} + \sum_{n=2}^{N-1} R_a(n)\, w_n
   \end{aligned}
   $$
   이다. $N = 2$이면 두 합은 빈 합 $0$이다.
3. (상수 $\beta_{q,a}$) $n \ge 2$에서 정해진 항 $R_a(n)\, w_n$의 급수와 $|R_a(n)|\, w_n$의 급수는 수렴한다. 실수
   $$
   \begin{aligned}
   \beta_{q,a} &= \frac{1}{\varphi(q)} \Bigl( 1 - \ln \ln 2 \\
   &\qquad - \sum_{n=2}^{\infty} (v_n - u_n) \Bigr) \\
   &\quad + \sum_{n=2}^{\infty} R_a(n)\, w_n
   \end{aligned}
   $$
   로 둔다. $v_n - u_n$의 급수가 수렴한다는 것은 메르텐스의 제2 정리의 (3)이다. $\beta_{q,a}$는 $q$와 $a$에만 기댄다.
4. (**등차수열의 메르텐스 제2 정리**) 정수 $N \ge 2$에서
   $$
   \begin{aligned}
   &\Bigl| \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p} - \frac{\ln \ln N}{\varphi(q)} - \beta_{q,a} \Bigr| \\
   &\quad < \frac{2C(q) + 1/(2\varphi(q))}{\ln N}
   \end{aligned}
   $$
   이다.
5. (극한) $n \ge 2$에서 정해진 항 $\sum_{p \le n,\ p \equiv a \pmod q} 1/p - \ln \ln n/\varphi(q)$를 1부터 다시 번호 붙인 수열은 $\beta_{q,a}$로 수렴한다.
6. ($q = 1$) $q = 1$이면 $R_a(n)$은 메르텐스의 제2 정리의 $R(n)$과 같고, $\beta_{1,a}$는 그 항목의 상수 $B$이며, (2)는 그 항목의 (1)과 같은 등식이다.
:::

:::english
Let $q$ be a natural number and $a$ an integer with $\gcd(a, q) = 1$. Euler's function $\varphi$, congruences and $\ln$ are as in the entries on Euler's phi function, congruence and the natural logarithm. The sum over the primes of one residue class $\sum_{p \le x,\ p \equiv a \pmod q}$ and the constant $C(q)$ are as in the entry on Mertens' first theorem in arithmetic progressions. Finite sums $\sum_{n=2}^{N-1}$ and empty sums are finite sums of real numbers; the sum of a series $\sum_{n=m}^{\infty}$, series of terms defined for $n \ge m$, and the sequence obtained by renumbering such terms from 1 are as in the entry on sums of series; convergence of sequences is as in the entry on limits of sequences.

For an integer $n \ge 2$ put
$$
\begin{aligned}
R_a(n) &= \sum_{\substack{p \le n \\ p \equiv a \pmod q}} \frac{\ln p}{p} - \frac{\ln n}{\varphi(q)},
\end{aligned}
$$
and let $w_n$, $u_n$, $v_n$ be given by the same formulas as in Mertens' second theorem:
$$
\begin{aligned}
w_n &= \frac{1}{\ln n} - \frac{1}{\ln(n + 1)}, \\
u_n &= 1 - \frac{\ln n}{\ln(n + 1)}, \\
v_n &= \ln \ln(n + 1) - \ln \ln n.
\end{aligned}
$$
The names $R_a(n)$, $w_n$, $u_n$, $v_n$ are used only within this statement. Then the following hold.

1. (The remainder in the first theorem) For every integer $n \ge 2$, $|R_a(n)| < C(q)$.
2. (An identity of finite sums) For every integer $N \ge 2$,
   $$
   \begin{aligned}
   &\sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p} - \frac{\ln \ln N}{\varphi(q)} \\
   &\quad = \frac{1}{\varphi(q)} \Bigl( 1 - \ln \ln 2 \\
   &\qquad\quad - \sum_{n=2}^{N-1} (v_n - u_n) \Bigr) \\
   &\qquad + \frac{R_a(N)}{\ln N} + \sum_{n=2}^{N-1} R_a(n)\, w_n.
   \end{aligned}
   $$
   For $N = 2$ both sums are the empty sum $0$.
3. (The constant $\beta_{q,a}$) The series of the terms $R_a(n)\, w_n$ and the series of the terms $|R_a(n)|\, w_n$, defined for $n \ge 2$, converge. Put
   $$
   \begin{aligned}
   \beta_{q,a} &= \frac{1}{\varphi(q)} \Bigl( 1 - \ln \ln 2 \\
   &\qquad - \sum_{n=2}^{\infty} (v_n - u_n) \Bigr) \\
   &\quad + \sum_{n=2}^{\infty} R_a(n)\, w_n.
   \end{aligned}
   $$
   The convergence of the series of $v_n - u_n$ is (3) of Mertens' second theorem. The number $\beta_{q,a}$ depends only on $q$ and $a$.
4. (**Mertens' second theorem in arithmetic progressions**) For every integer $N \ge 2$,
   $$
   \begin{aligned}
   &\Bigl| \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p} - \frac{\ln \ln N}{\varphi(q)} - \beta_{q,a} \Bigr| \\
   &\quad < \frac{2C(q) + 1/(2\varphi(q))}{\ln N}.
   \end{aligned}
   $$
5. (The limit) The sequence obtained by renumbering from 1 the terms $\sum_{p \le n,\ p \equiv a \pmod q} 1/p - \ln \ln n/\varphi(q)$, defined for $n \ge 2$, converges to $\beta_{q,a}$.
6. ($q = 1$) If $q = 1$, then $R_a(n)$ equals $R(n)$ of Mertens' second theorem, $\beta_{1,a}$ is the constant $B$ of that entry, and (2) is the identity (1) of that entry.
:::

## 직관

등차수열의 메르텐스 제1 정리는 법 $q$로 $a$와 합동인 소수 위의 $\ln p/p$의 합이 $\ln n/\varphi(q)$와 $C(q)$보다 덜 떨어져 있다고 말합니다. $1/p$는 $\ln p/p$에 $1/\ln p$를 곱한 것이므로, 메르텐스의 제2 정리에서처럼 부분합으로 바꾸어 더하면 역수의 합은 그 합에 $1/\ln n$의 차 $w_n$을 곱해 더한 것이 됩니다. 주된 부분 $\ln n/\varphi(q)$가 만드는 합은 메르텐스의 제2 정리의 계산을 $\varphi(q)$로 나눈 것이어서 $\ln \ln N/\varphi(q)$와 상수만큼 다르고, 나머지 $R_a(n)$이 만드는 합은 $|R_a(n)| < C(q)$이고 $w_n$의 합이 유한하므로 수렴합니다.

그래서 $\varphi(q)$개의 잉여류는 소수의 역수의 합을 거의 똑같이 나누어 가집니다. 각 잉여류의 몫은 $\ln \ln N/\varphi(q)$만큼 자라고, 잉여류마다 다른 것은 상수 $\beta_{q,a}$뿐입니다. 상수는 $R_a(n)$의 값 전체에 기대므로 잉여류마다 달라질 수 있습니다.

## 증명

:::idea
소수 위의 부분합 공식에 법 $q$로 $a$와 합동인 소수에서만 $\ln p/p$이고 나머지 소수에서 $0$인 $g$와 $h(n) = 1/\ln n$을 넣고, 등차수열의 메르텐스 제1 정리의 합 $\ln n/\varphi(q) + R_a(n)$을 대입한 뒤, 메르텐스의 제2 정리와 같이 망원 합과 그 작은 오차로 나눈다.
:::

:::hint
$g$가 $0$인 소수는 합에 아무것도 보태지 않으므로, $\operatorname{Pr}(n)$ 위의 $g$의 합은 법 $q$로 $a$와 합동인 소수 위의 $\ln p/p$의 합과 같습니다.
:::

:::hint
꼬리 $\sum_{n \ge N} (v_n - u_n)$은 메르텐스의 제2 정리의 (2)의 두 부등식 $v_n < 1/(n \ln n)$, $u_n > 1/((n+1)\ln(n+1))$로 망원 합 아래에 놓입니다.
:::

:::proof
아래에서 $\varphi = \varphi(q)$로 쓴다. $\varphi$는 자연수이므로 $\varphi > 0$이다. $n$, $N$은 $2$ 이상인 정수이고, [[natural-logarithm|자연로그]]의 (1), (3)에 의해 $0 < \ln 2 \le \ln n < \ln(n + 1)$이다. 그래서 $\ln \ln n$과 $w_n$, $u_n$, $v_n$이 정해진다. 법 $q$로 $a$와 합동인 소수를 줄여 "$a$-소수"라 하고, $E(n) = \{p \in \operatorname{Pr}(n) : p \equiv a \pmod q\}$로 둔다.

**(가) 망원 합의 꼴.** 정수 $m \ge 1$, $b \ge m - 1$과 $m \le n \le b + 1$인 정수 $n$마다 정해진 실수 $f(n)$에 대하여
$$
\begin{aligned}
&\sum_{n=m}^{b} \bigl(f(n) - f(n + 1)\bigr) \\
&\quad = f(m) - f(b + 1)
\end{aligned}
$$
이다. $0 \le i \le b - m + 1$인 정수 $i$마다 $c_i = f(m + i)$로 두면 [[telescoping-sum|망원 합]]의 (2)에 의해 $\sum_{i=1}^{b-m+1} (c_{i-1} - c_i) = c_0 - c_{b-m+1}$이고, [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (2)를 $r = m - 1$로 쓰면 왼쪽은 $\sum_{n=m}^{b} (c_{n-m} - c_{n-m+1})$이기 때문이다.

**(1)** 등차수열의 메르텐스 제1 정리의 (3)을 $N = n$에 쓴 것이다.

**(2)** 소수 $p$에서 $p$가 $a$-소수이면 $g(p) = \ln p/p$, 아니면 $g(p) = 0$으로 두고, $h(n) = 1/\ln n$으로 둔다. 그러면 $h(n) - h(n + 1) = w_n$이다.

[[prime-counting|x 이하인 소수의 집합과 개수]]의 소수 위의 합의 정의에 의해 $\sum_{p \le n} g(p)$는 $\operatorname{Pr}(n)$ 위의 $g$의 합이다. $E(n) \subseteq \operatorname{Pr}(n)$이고 $\operatorname{Pr}(n) - E(n)$에서 $g = 0$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)의 등호에 의해
$$
\begin{aligned}
\sum_{p \le n} g(p) &= \sum_{p \in E(n)} \frac{\ln p}{p} \\
&= \frac{\ln n}{\varphi} + R_a(n)
\end{aligned}
$$
이다. 같은 방식으로, $a$-소수 $p$에서 $\ln p > 0$이므로 $g(p)\, h(p) = 1/p$이고 나머지 소수에서 $g(p)\, h(p) = 0$이어서 $\sum_{p \le N} g(p)\, h(p) = \sum_{p \le N,\ p \equiv a \pmod q} 1/p$이다.

[[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]의 (1)에 이것들을 넣으면
$$
\begin{aligned}
&\sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p} = \frac{\ln N/\varphi + R_a(N)}{\ln N} \\
&\qquad + \sum_{n=2}^{N-1} \Bigl( \frac{\ln n}{\varphi} + R_a(n) \Bigr) w_n
\end{aligned}
$$
이다. [[mertens-second-theorem|메르텐스의 제2 정리]]의 (2)에 의해 $(\ln n)\, w_n = u_n$이고, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)(범위에서만 정해진 항은 그 (8))에 의해 오른쪽은
$$
\begin{aligned}
&\frac{1}{\varphi} + \frac{R_a(N)}{\ln N} + \frac{1}{\varphi} \sum_{n=2}^{N-1} u_n \\
&\qquad + \sum_{n=2}^{N-1} R_a(n)\, w_n
\end{aligned}
$$
이다. (가)를 $f(n) = -\ln \ln n$, $m = 2$, $b = N - 1$에 쓰면 $\sum_{n=2}^{N-1} v_n = \ln \ln N - \ln \ln 2$이고, $u_n = v_n - (v_n - u_n)$이므로 다시 선형성에 의해
$$
\begin{aligned}
\sum_{n=2}^{N-1} u_n &= \ln \ln N - \ln \ln 2 \\
&\quad - \sum_{n=2}^{N-1} (v_n - u_n)
\end{aligned}
$$
이다. 이것을 넣고 양쪽에서 $\ln \ln N/\varphi$를 빼면 (2)이다.

**(3)** $n \ge 2$에서 $w_n > 0$이고(메르텐스의 제2 정리의 (2)) (1)에 의해 $0 \le |R_a(n)|\, w_n < C(q)\, w_n$이다. (가)를 $f(n) = 1/\ln n$에 쓰면 $1 \le k$인 정수 $k$에서
$$
\sum_{n=2}^{k} w_n = \frac{1}{\ln 2} - \frac{1}{\ln(k + 1)} < \frac{1}{\ln 2}
$$
이다($k = 1$이면 빈 합 $0$). 유한 합의 선형성과 부등식의 (3)과 (1)에 의해 $|R_a(n)|\, w_n$의 부분합은 모두 $C(q)/\ln 2$ 이하이고, [[sum-of-a-series|급수의 합]]의 (4)의 (ii)에 의해 그 급수는 수렴한다. $w_n > 0$이므로 $|R_a(n)\, w_n| = |R_a(n)|\, w_n$이고, 급수의 합의 (5)에 의해 $R_a(n)\, w_n$의 급수도 수렴한다. $v_n - u_n$의 급수의 수렴은 메르텐스의 제2 정리의 (3)이다. 그래서 $\beta_{q,a}$는 실수이고, 그 정의에는 $q$와 $a$만 들어간다.

**(4)** 급수의 합의 (2)를 $m = 2$, $K = N - 1$에 쓰면 두 급수 각각에서 $\sum_{n=2}^{\infty} = \sum_{n=2}^{N-1} + \sum_{n=N}^{\infty}$이고, 꼬리의 급수도 수렴한다. 이것을 $\beta_{q,a}$의 정의와 (2)에 넣으면
$$
\begin{aligned}
&\sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p} - \frac{\ln \ln N}{\varphi} - \beta_{q,a} \\
&\quad = \frac{R_a(N)}{\ln N} + \frac{1}{\varphi} \sum_{n=N}^{\infty} (v_n - u_n) \\
&\qquad - \sum_{n=N}^{\infty} R_a(n)\, w_n
\end{aligned}
$$
이다. 세 항을 따로 누른다.

- (1)에 의해 $|R_a(N)|/\ln N < C(q)/\ln N$이다.
- 메르텐스의 제2 정리의 (2)에 의해 $n \ge N$에서 $0 < v_n - u_n$이고, $v_n < f(n)$, $u_n > f(n + 1)$이다. 여기서 $f(n) = 1/(n \ln n)$이다. 그래서 $v_n - u_n < f(n) - f(n + 1)$이다. (가)를 $m = N$에 쓰면 $N - 1 \le k$인 정수 $k$에서 $\sum_{n=N}^{k} (f(n) - f(n + 1)) = f(N) - f(k + 1) < f(N)$이다($k = N - 1$이면 빈 합 $0$). 따라서 꼬리의 부분합은 모두 $f(N)$ 이하이고, 급수의 합의 (4)의 (ii)에 의해 $0 \le \sum_{n=N}^{\infty} (v_n - u_n) \le \frac{1}{N \ln N} \le \frac{1}{2 \ln N}$이다.
- (가)를 $f(n) = 1/\ln n$, $m = N$에 쓰면 $\sum_{n=N}^{k} w_n = \frac{1}{\ln N} - \frac{1}{\ln(k + 1)} < \frac{1}{\ln N}$이므로 급수의 합의 (4)의 (ii)에 의해 $\sum_{n=N}^{\infty} w_n \le \frac{1}{\ln N}$이다. 급수의 합의 (5), (4)의 (i), (3)과 (1)에 의해
$$
\begin{aligned}
\Bigl| \sum_{n=N}^{\infty} R_a(n)\, w_n \Bigr| &\le \sum_{n=N}^{\infty} |R_a(n)|\, w_n \\
&\le C(q) \sum_{n=N}^{\infty} w_n \\
&\le \frac{C(q)}{\ln N}
\end{aligned}
$$
이다.

[[triangle-inequality|삼각부등식]]의 (5)로 셋을 모으면, 첫째 항의 부등식이 진짜 부등식이므로
$$
\begin{aligned}
&\Bigl| \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p} - \frac{\ln \ln N}{\varphi} - \beta_{q,a} \Bigr| \\
&\quad < \frac{C(q)}{\ln N} + \frac{1}{2\varphi \ln N} + \frac{C(q)}{\ln N}
\end{aligned}
$$
이고, 이것이 (4)이다.

**(5)** $K_0 = 2C(q) + 1/(2\varphi)$로 두면 $K_0 > 0$이다. 1부터 다시 번호 붙인 수열의 $j$번째 항은 $x_j = \sum_{p \le j+1,\ p \equiv a \pmod q} 1/p - \ln \ln(j + 1)/\varphi$이다. $\varepsilon$을 양의 실수라 하자. [[laws-of-logarithm|로그의 법칙]]의 (5)에 의해 양의 실수 $K$가 있어 $K < x$인 모든 양의 실수 $x$에서 $K_0/\varepsilon < \ln x$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < J$인 자연수 $J$가 있다. $j \ge J$인 자연수 $j$에서 $K < j + 1$이므로 $0 < K_0/\varepsilon < \ln(j + 1)$이고, (4)를 $N = j + 1$에 쓰면 $|x_j - \beta_{q,a}| < K_0/\ln(j + 1) < \varepsilon$이다.

**(6)** $q = 1$이면 오일러 피 함수의 정의에 의해 $\varphi(1) = 1$이고, 모든 정수 $m$에서 $m - a = 1 \cdot (m - a)$이므로 $m \equiv a \pmod 1$이다. 그래서 $E(n) = \operatorname{Pr}(n)$이고, 법 $1$로 $a$와 합동인 소수 위의 합은 소수 위의 합 $\sum_{p \le n}$과 같다. 따라서 $R_a(n) = \sum_{p \le n} \ln p/p - \ln n$은 메르텐스의 제2 정리의 $R(n)$이고, $\beta_{1,a}$의 정의는 그 항목의 $B$의 정의와 같은 식이며, (2)는 그 항목의 (1)과 같은 등식이다. $\blacksquare$
:::

## 예시와 반례

:::example[N = 2 에서의 등식]
$N = 2$이면 (2)의 두 합은 빈 합이고, (2)는 $\sum_{p \le 2,\ p \equiv a \pmod q} 1/p - \ln \ln 2/\varphi = (1 - \ln \ln 2)/\varphi + R_a(2)/\ln 2$를 말합니다. $2 \le 2$인 소수는 $2$뿐이므로 두 경우로 나누어 직접 확인할 수 있습니다.

- $2 \equiv a \pmod q$이면 왼쪽은 $\frac12 - \frac{\ln \ln 2}{\varphi}$이고, $R_a(2) = \frac{\ln 2}{2} - \frac{\ln 2}{\varphi}$이므로 오른쪽은 $\frac{1 - \ln \ln 2}{\varphi} + \frac12 - \frac{1}{\varphi}$이어서 같습니다.
- $2 \not\equiv a \pmod q$이면 왼쪽은 $-\frac{\ln \ln 2}{\varphi}$이고, $R_a(2) = -\frac{\ln 2}{\varphi}$이므로 오른쪽은 $\frac{1 - \ln \ln 2}{\varphi} - \frac{1}{\varphi}$이어서 같습니다.

예컨대 $q = 3$이면 $a = 2$가 앞의 경우, $a = 1$이 뒤의 경우입니다.
:::

:::example[법 3 의 두 잉여류의 상수]
$q = 3$이면 $\varphi(3) = 2$이고 $a = 1, 2$의 두 잉여류가 있습니다. 프로그램으로 계산하면 $N = 10^3, 10^5, 10^7$에서 $a = 1$의 차 $\sum_{p \le N,\ p \equiv 1 \pmod 3} 1/p - \frac12 \ln \ln N$은 약 $-0.3538$, $-0.3566$, $-0.3569$이고, $a = 2$의 차는 약 $0.2859$, $0.2850$, $0.2850$입니다. 두 차는 각자 거의 움직이지 않으므로 $\beta_{3,1} \approx -0.357$, $\beta_{3,2} \approx 0.285$로 보이고, 계산으로 보면 두 잉여류의 상수는 다릅니다. 두 차의 합은 $N = 10^7$에서 약 $-0.0718$이고, 메르텐스의 제2 정리의 $B \approx 0.2615$에서 $\frac13$을 뺀 수와 가깝습니다.

(4)가 보장하는 한계는 이보다 훨씬 거칩니다. 법 $3$의 주 지표가 아닌 지표 $\chi$를 계산하면 $L(1, \chi) \approx 0.6046$이므로 $C(3) \approx 22.25$이고, (4)의 한계는 $N = 10^7$에서도 $44.7/\ln 10^7 \approx 2.8$입니다. 위의 수치로 보면 $N = 10^3$에서의 실제 오차도 $0.004$를 넘지 않는 것으로 보입니다.
:::

:::counterexample[법 3, a = 2 에서 차가 오르내린다]
(5)는 차가 $\beta_{q,a}$로 수렴한다고 말하지만, 차가 한 방향으로 움직이는 것은 아닙니다. $q = 3$, $a = 2$에서 $N$번째 차를 $x_N = \sum_{p \le N,\ p \equiv 2 \pmod 3} 1/p - \frac12 \ln \ln N$으로 두겠습니다. $5$는 소수이고 $5 \equiv 2 \pmod 3$이므로 $x_5 - x_4 = \frac15 - \frac12 v_4$입니다. 메르텐스의 제2 정리의 (2)에 의해 $v_4 < 1/(4 \ln 4)$이고, [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 \ge \frac12$이므로 [[laws-of-logarithm|로그의 법칙]]의 (1)에 의해 $\ln 4 = 2 \ln 2 \ge 1$입니다. 그래서 $\frac12 v_4 < \frac18 < \frac15$이고 $x_5 > x_4$입니다. 반면 $6$은 소수가 아니므로 $x_6 - x_5 = -\frac12 v_5 < 0$입니다.
:::

## 역사와 맥락

Villarino 는 메르텐스가 1874년 논문에서 소수 전체의 역수의 합에 대해 이 꼴의 정리를 명시적인 오차와 함께 증명했다고 적습니다. 이 항목의 증명은 Villarino 의 해설이 정리한 부분합의 길을 이산 부분합으로 따른 것이고, 그 길에 디리클레 지표로 얻은 등차수열의 메르텐스 제1 정리를 넣은 것입니다.

## 확인 질문

:::check[$q = 2$, $a = 1$이면 $\beta_{2,1}$은 메르텐스의 제2 정리의 $B$와 어떤 관계입니까?]
$\varphi(2) = 1$이고 $2$로 나눈 나머지가 $1$인 소수는 $2$가 아닌 모든 소수이므로, $N \ge 2$에서 $\sum_{p \le N,\ p \equiv 1 \pmod 2} 1/p = \sum_{p \le N} 1/p - \frac12$입니다. 그래서 (5)의 수열은 메르텐스의 제2 정리의 (5)의 수열에서 $\frac12$을 뺀 것이고, 극한은 하나뿐이므로 $\beta_{2,1} = B - \frac12$입니다.
:::
