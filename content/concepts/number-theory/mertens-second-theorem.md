---
title: 메르텐스의 제2 정리
title_en: Mertens' Second Theorem
aliases: [메르텐스의 둘째 정리, 소수의 역수의 합과 로그의 로그, 마이셀–메르텐스 상수, Mertens' second theorem, Meissel–Mertens constant]
kind: theorem
field: number-theory
msc: ["11N05"]
level: undergrad
summary: 2 이상인 정수 N 에서 N 이하인 소수의 역수의 합 S(N) 과 ln ln N 의 차를 유한 합의 등식으로 쓰고, 두 급수로 정한 상수 B 에 대해 |S(N) − ln ln N − B| < 8/ln N 임을 증명한다. 따라서 S(N) − ln ln N 은 B 로 수렴한다. 증명은 적분 없이 소수 위의 부분합 공식과 메르텐스의 제1 정리로 한다.
requires: [set, function, finite-set, prime-number, absolute-value, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, sequence, limit-of-sequence, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, sum-of-a-series, natural-logarithm, laws-of-logarithm, integrals-with-logarithm-and-exponential, prime-counting, summation-by-parts-over-primes, mertens-first-theorem]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 2.3절 'The First Grossehilfsatz' 의 Example 2, (2.3.1)–(2.3.2) 와 Theorem 6, (2.3.4)–(2.3.5) (pp. 6–7), 1.2절 'Legendre and Chebyshev' (p. 3), 1.3절 'Mertens' 의 Theorem 2–4 (pp. 3–4), 3.4절 'Mertens’ Use of Partial Summation' 의 (3.4.1) (p. 11) 과 Theorem 9 (p. 12), 3.7절 'The Formula for the Constant H' (pp. 24–25), 4.1절 'Retrospect' (p. 25)
    checked: original
    note: "출처의 Example 2 는 적분 꼴 부분합(Theorem 5)에 a(r) = ln p/p(r = p 일 때), f(r) = 1/ln r, y = 2 를 넣어 Σ_{p⩽x} 1/p = A(x)/ln x + ∫_2^x A(t)/(t(ln t)²) dt 를 얻고, Grossehilfsatz 1 의 R(t) 로 A(t) = ln t + R(t) 를 넣어 Theorem 6 을 얻는다: x ⩾ 2 인 실수에서 Σ_{p⩽x} 1/p = ln ln x + B + δ, |δ| < 4/ln x 이고 B := 1 − ln ln 2 + ∫_2^∞ R(t)/(t(ln t)²) dt 이다. 출처의 R(t) 정의에는 합의 범위가 p ⩽ x 로 적혀 있는데, 문맥상 p ⩽ t 이다. 이 항목의 (1)은 같은 대입을 소수 위의 이산 부분합 공식으로 한 것이고, 적분 ∫_2^∞ R(t)/(t(ln t)²) dt 의 자리에 급수 Σ R(n)(1/ln n − 1/ln(n + 1)) 이, ∫ dt/(t ln t) = ln ln x − ln ln 2 의 자리에 망원 합과 그 오차 Σ(v_n − u_n) 이 온다. 그래서 B 의 꼴이 출처와 다르고(같은 수인지는 이 항목이 따로 진술하지 않는다), 오차 상수도 8 로 출처의 4 보다 거칠다. 3.4절은 메르텐스 자신이 a(n) = ln p/p, f(n) = 1/(n^ρ ln n) 으로 둔 이산 부분합 (3.4.1)을 쓰고 A(n) = ln n + R(n) 을 넣어 R(n)(1/(n^ρ ln n) − 1/((n + 1)^ρ ln(n + 1))) 의 급수를 얻는 계산을 적는다(Theorem 9, p. 12). ρ = 0 으로 두면 이 항목의 Σ R(n) w_n 과 같은 꼴이다. 1.3절의 Theorem 3 은 B 를 Σ_{p⩽x} 1/p − ln ln x 의 극한으로 적고(이 항목의 (5)), Theorem 4 는 B 를 소수에 걸친 ln(1 − 1/p) + 1/p 의 합으로 적는다(p. 4). 이 합은 3.7절의 H 의 부호를 바꾼 것이어서, 3.7절의 B = γ − H 와 오일러 상수 γ 만큼 어긋난다. 출처는 메르텐스가 계산한 값으로 B ≈ 0.2614972128 을 적는다(p. 4, p. 25). 예시 'N = 1000 에서의 크기'가 비교하는 B 의 값이 이것이다. 1.2절은 르장드르가 1808년에 Σ_{p⩽G} 1/p = ln(ln G − 0.08366) + C 를 증명 없이 적었고 체비쇼프가 1852년에 그 증명을 시도했으나 이루지 못했다고 적는다(p. 3). 4.1절은 현대의 증명이 주어진 합에 부분합을 바로 쓰는 것이고 메르텐스의 증명은 수렴하는 '소수 제타 함수'에서 출발해 ρ → 0+ 일 때의 나머지를 살핀다고 적는다(p. 25)."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절, 메르텐스의 둘째 정리를 소개하는 문단 (p. 19)
    checked: original
    note: "출처는 1874년 메르텐스의 둘째 정리가 Σ_{p≤n} 1/p − log log n 이 n → ∞ 에서 마이셀–메르텐스 상수 M = 0.261497…(아다마르–드 라 발레 푸생 상수라고도 한다고 적는다)로 수렴한다는 것이라고 적는다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. N = 2…10⁵ 에서 세 정리의 어림 재계산, 조건부 정리의 출처 주장 원문 검색."
added: 2026-12-15
---

:::statement
소수, $\operatorname{Pr}(x)$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 실수의 유한 합 $\sum_{n=2}^{N-1}$과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 급수의 합 $\sum_{n=m}^{\infty}$, $n \ge m$에서 정해진 항의 급수와 그 항을 1부터 다시 번호 붙인 수열은 [[sum-of-a-series|급수의 합]]의 것이며, 수열의 수렴과 극한은 [[limit-of-sequence|수열의 극한]]의 것이다.

정수 $N \ge 2$에 대하여
$$
S(N) = \sum_{p \le N} \frac{1}{p}
$$
로 두고, 정수 $n \ge 2$에 대하여
$$
\begin{aligned}
R(n) &= \sum_{p \le n} \frac{\ln p}{p} - \ln n, \\
w_n &= \frac{1}{\ln n} - \frac{1}{\ln(n + 1)}, \\
u_n &= 1 - \frac{\ln n}{\ln(n + 1)}, \\
v_n &= \ln \ln(n + 1) - \ln \ln n
\end{aligned}
$$
로 둔다. $n \ge 2$이면 $0 < \ln n < \ln(n + 1)$이므로 이 수들은 실수이다. 이름 $S(N)$, $R(n)$, $w_n$, $u_n$, $v_n$은 이 진술 안에서 쓰는 이름이다. 다음이 성립한다.

1. (유한 합의 등식) 정수 $N \ge 2$에서
   $$
   \begin{aligned}
   &S(N) - \ln \ln N \\
   &\quad = 1 - \ln \ln 2 + \frac{R(N)}{\ln N} \\
   &\qquad - \sum_{n=2}^{N-1} (v_n - u_n) \\
   &\qquad + \sum_{n=2}^{N-1} R(n)\, w_n
   \end{aligned}
   $$
   이다. $N = 2$이면 두 합은 빈 합 $0$이다.
2. (한 칸의 어림) 정수 $n \ge 2$에서 $0 < w_n$, $u_n = (\ln n)\, w_n$이고
   $$
   \begin{aligned}
   \frac{1}{(n + 1) \ln(n + 1)} &< u_n < v_n \\
   &< \frac{1}{n \ln n}
   \end{aligned}
   $$
   이며
   $$
   0 < v_n - u_n < \frac{1}{n^2 (\ln n)^2}
   $$
   이다. 또 $|R(n)| < 3$이다.
3. (두 급수와 상수 $B$) $n \ge 2$에서 정해진 항 $v_n - u_n$의 급수와 $R(n)\, w_n$의 급수는 수렴하고, $|R(n)|\, w_n$의 급수도 수렴한다. 실수
   $$
   \begin{aligned}
   B &= 1 - \ln \ln 2 - \sum_{n=2}^{\infty} (v_n - u_n) \\
   &\qquad + \sum_{n=2}^{\infty} R(n)\, w_n
   \end{aligned}
   $$
   로 둔다. 이름 $B$는 이 항목과 이 항목을 인용하는 항목에서 이 수를 가리킨다.
4. (**메르텐스의 제2 정리**, Mertens' second theorem) 정수 $N \ge 2$에서
   $$
   \bigl| S(N) - \ln \ln N - B \bigr| < \frac{8}{\ln N}
   $$
   이다. 특히 $\bigl| S(N) - \ln \ln N - B \bigr| < 16$이다.
5. (극한) $n \ge 2$에서 정해진 항 $S(n) - \ln \ln n$을 1부터 다시 번호 붙인 수열은 $B$로 수렴한다.
:::

:::english
Primes, $\operatorname{Pr}(x)$ and sums over primes $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$, and $\ln$ is the natural logarithm. Finite sums $\sum_{n=2}^{N-1}$ and empty sums are finite sums of real numbers; the sum of a series $\sum_{n=m}^{\infty}$, series of terms defined for $n \ge m$, and the sequence obtained by renumbering such terms from 1 are as in the entry on sums of series; convergence and limits of sequences are as in the entry on limits of sequences.

For an integer $N \ge 2$ put
$$
S(N) = \sum_{p \le N} \frac{1}{p},
$$
and for an integer $n \ge 2$ put
$$
\begin{aligned}
R(n) &= \sum_{p \le n} \frac{\ln p}{p} - \ln n, \\
w_n &= \frac{1}{\ln n} - \frac{1}{\ln(n + 1)}, \\
u_n &= 1 - \frac{\ln n}{\ln(n + 1)}, \\
v_n &= \ln \ln(n + 1) - \ln \ln n.
\end{aligned}
$$
For $n \ge 2$ we have $0 < \ln n < \ln(n + 1)$, so these are real numbers. The names $S(N)$, $R(n)$, $w_n$, $u_n$, $v_n$ are used only within this statement. Then the following hold.

1. (An identity of finite sums) For every integer $N \ge 2$,
   $$
   \begin{aligned}
   &S(N) - \ln \ln N \\
   &\quad = 1 - \ln \ln 2 + \frac{R(N)}{\ln N} \\
   &\qquad - \sum_{n=2}^{N-1} (v_n - u_n) \\
   &\qquad + \sum_{n=2}^{N-1} R(n)\, w_n.
   \end{aligned}
   $$
   For $N = 2$ both sums are the empty sum $0$.
2. (Estimates for one step) For every integer $n \ge 2$ we have $0 < w_n$, $u_n = (\ln n)\, w_n$,
   $$
   \begin{aligned}
   \frac{1}{(n + 1) \ln(n + 1)} &< u_n < v_n \\
   &< \frac{1}{n \ln n},
   \end{aligned}
   $$
   and
   $$
   0 < v_n - u_n < \frac{1}{n^2 (\ln n)^2}.
   $$
   Moreover $|R(n)| < 3$.
3. (Two series and the constant $B$) The series of the terms $v_n - u_n$ and the series of the terms $R(n)\, w_n$, defined for $n \ge 2$, converge, and so does the series of the terms $|R(n)|\, w_n$. Put
   $$
   \begin{aligned}
   B &= 1 - \ln \ln 2 - \sum_{n=2}^{\infty} (v_n - u_n) \\
   &\qquad + \sum_{n=2}^{\infty} R(n)\, w_n.
   \end{aligned}
   $$
   The name $B$ denotes this number in this entry and in the entries that cite it.
4. (**Mertens' second theorem**) For every integer $N \ge 2$,
   $$
   \bigl| S(N) - \ln \ln N - B \bigr| < \frac{8}{\ln N}.
   $$
   In particular $\bigl| S(N) - \ln \ln N - B \bigr| < 16$.
5. (The limit) The sequence obtained by renumbering from 1 the terms $S(n) - \ln \ln n$, defined for $n \ge 2$, converges to $B$.
:::

## 직관

$\ln p / p$의 합 $A(n)$은 메르텐스의 제1 정리에 의해 $\ln n$과 상수 이내로 같습니다. $1/p$는 $\ln p / p$에 $1/\ln p$를 곱한 것이므로, 부분합으로 바꾸어 더하면 $S(N)$은 $A(n)$에 $1/\ln n$의 차 $w_n$을 곱해 더한 것이 됩니다. 이때 $A(n)$의 주된 부분 $\ln n$이 만드는 합 $\sum (\ln n) w_n$은 $\ln \ln N$과 거의 같고, 나머지 $R(n)$이 만드는 합은 $|R(n)| < 3$과 $\sum w_n < 1/\ln 2$ 덕분에 수렴합니다. 그래서 $S(N) - \ln \ln N$에서 $N$에 따라 자라는 부분이 사라지고 상수 $B$와 작은 꼬리가 남습니다.

비유하자면 높이가 $\ln n$ 근처에서 흔들리는 계단을, 아래로 갈수록 좁아지는 폭 $w_n$으로 쌓는 것입니다. 흔들림 $R(n)$은 줄어들지 않아도 폭의 합이 유한하므로 흔들림이 보태는 넓이는 유한하고, 그것이 $B$의 일부가 됩니다. 꼬리의 폭은 $\sum_{n \ge N} w_n \le 1/\ln N$이어서 오차는 $1/\ln N$의 상수배로 천천히 줄어듭니다.

## 증명

:::idea
소수 위의 부분합 공식에 $g(p) = \ln p/p$, $h(n) = 1/\ln n$을 넣고, 제1 정리의 $A(n) = \ln n + R(n)$을 대입한 뒤, $(\ln n) w_n$을 $\ln \ln$의 망원 합과 그 작은 오차로 나눈다.
:::

:::hint
$t = \ln(n+1)/\ln n$으로 두면 $u_n = 1 - 1/t$, $v_n = \ln t$입니다. 자연로그의 어림 $1 - 1/t \le \ln t \le t - 1$을 쓰세요.
:::

:::hint
꼬리 $\sum_{n \ge N} w_n$은 망원 합이고 $1/\ln N$ 이하입니다. $\sum_{n \ge N} 1/(n(n-1))$도 망원 합입니다.
:::

:::proof
**(가) 망원 합의 꼴.** 정수 $a \ge 1$, $b \ge a - 1$과 $a \le n \le b + 1$인 정수 $n$마다 정해진 실수 $f(n)$에 대하여
$$
\begin{aligned}
&\sum_{n=a}^{b} \bigl(f(n) - f(n + 1)\bigr) \\
&\quad = f(a) - f(b + 1)
\end{aligned}
$$
이다. 실제로 $0 \le i \le b - a + 1$인 정수 $i$마다 $c_i = f(a + i)$로 두면 [[telescoping-sum|망원 합]]의 (2)에 의해 $\sum_{i=1}^{b-a+1} (c_{i-1} - c_i) = c_0 - c_{b-a+1} = f(a) - f(b + 1)$이고, [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (2)를 $r = a - 1$로 쓰면 왼쪽은 $\sum_{n=a}^{b} (c_{n-a} - c_{n-a+1}) = \sum_{n=a}^{b} (f(n) - f(n + 1))$이다.

아래에서 $n$, $N$은 $2$ 이상인 정수이다. [[natural-logarithm|자연로그]]의 (3)에 의해 $0 < \ln 2 \le \ln n < \ln(n + 1)$이다.

**(2)** $0 < \ln n < \ln(n + 1)$이므로 $1/\ln(n + 1) < 1/\ln n$이고 $0 < w_n$이다. [[real-number-arithmetic|실수의 계산 법칙]]에 의해 $(\ln n) w_n = 1 - \ln n/\ln(n + 1) = u_n$이다.

$t = \ln(n + 1)/\ln n$으로 두면 $1 < t$이고 $u_n = 1 - t^{-1}$이며, [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $v_n = \ln t$이다. 자연로그의 (6)을 $t \ne 1$에 쓰면 $1 - t^{-1} < \ln t < t - 1$, 곧 $u_n < v_n < t - 1$이다. [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (5)에 의해 $\frac{1}{n+1} < \ln(n + 1) - \ln n < \frac{1}{n}$이므로
$$
\begin{aligned}
t - 1 &= \frac{\ln(n + 1) - \ln n}{\ln n} \\
&< \frac{1}{n \ln n}, \\
u_n &= \frac{\ln(n + 1) - \ln n}{\ln(n + 1)} \\
&> \frac{1}{(n + 1) \ln(n + 1)}
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
v_n - u_n &< (t - 1) - (1 - t^{-1}) \\
&= \frac{(t - 1)^2}{t} < (t - 1)^2 \\
&< \frac{1}{n^2 (\ln n)^2}
\end{aligned}
$$
이다($1 < t$이므로 $(t-1)^2/t < (t-1)^2$이고, $0 < t - 1 < 1/(n \ln n)$이다). 마지막으로 $R(n) = A(n) - \ln n$은 [[mertens-first-theorem|메르텐스의 제1 정리]]의 $A(n)$에 대한 것이므로 그 (4)에 의해 $|R(n)| < 3$이다.

**(1)** [[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]의 (1)을 $g(p) = \ln p/p$, $h(n) = 1/\ln n$에 쓴다. 그 항목의 $G(n)$은 $\sum_{p \le n} \ln p/p = \ln n + R(n)$이고, 소수 $p$에서 $g(p) h(p) = 1/p$이므로
$$
\begin{aligned}
S(N) &= \frac{\ln N + R(N)}{\ln N} \\
&\quad + \sum_{n=2}^{N-1} \bigl(\ln n + R(n)\bigr) w_n
\end{aligned}
$$
이다. (2)의 $(\ln n) w_n = u_n$과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)에 의해
$$
\begin{aligned}
S(N) &= 1 + \frac{R(N)}{\ln N} + \sum_{n=2}^{N-1} u_n \\
&\quad + \sum_{n=2}^{N-1} R(n)\, w_n
\end{aligned}
$$
이다. $u_n = v_n - (v_n - u_n)$이고, (가)를 $f(n) = -\ln \ln n$, $a = 2$, $b = N - 1$에 쓰면 $\sum_{n=2}^{N-1} v_n = \ln \ln N - \ln \ln 2$이다. 다시 선형성으로 $\sum_{n=2}^{N-1} u_n = \ln \ln N - \ln \ln 2 - \sum_{n=2}^{N-1} (v_n - u_n)$이고, 이것을 넣어 양쪽에서 $\ln \ln N$을 빼면 (1)이다.

**(3)** 급수의 합의 (4)의 (ii)를 쓴다. $n \ge 2$에서 $0 < v_n - u_n$이고, (2)와 $\ln 2 \le \ln n$, $n^2 \ge n(n-1)$에 의해 $v_n - u_n < \frac{1}{(\ln 2)^2} \bigl(\frac{1}{n - 1} - \frac{1}{n}\bigr)$이다. (가)를 $f(n) = \frac{1}{n - 1}$에 쓰면 $1 \le k$인 정수 $k$에서
$$
\sum_{n=2}^{k} \Bigl(\frac{1}{n - 1} - \frac{1}{n}\Bigr) = 1 - \frac{1}{k} < 1
$$
이므로($k = 1$이면 빈 합 $0$), 유한 합의 선형성과 부등식의 (3)과 (1)에 의해 부분합 $\sum_{n=2}^{k} (v_n - u_n)$은 모두 $1/(\ln 2)^2$ 이하이고, 그 급수는 수렴한다.

다음으로 $0 \le |R(n)|\, w_n < 3 w_n$이고, (가)를 $f(n) = 1/\ln n$에 쓰면 $\sum_{n=2}^{k} w_n = \frac{1}{\ln 2} - \frac{1}{\ln(k + 1)} < \frac{1}{\ln 2}$이므로 같은 방식으로 $|R(n)|\, w_n$의 급수는 수렴한다. $w_n > 0$이므로 $|R(n)\, w_n| = |R(n)|\, w_n$이고, 급수의 합의 (5)에 의해 $R(n)\, w_n$의 급수도 수렴한다.

**(4)** 급수의 합의 (2)를 $m = 2$, $K = N - 1$에 쓰면 두 급수 각각에서 $\sum_{n=2}^{\infty} = \sum_{n=2}^{N-1} + \sum_{n=N}^{\infty}$이고, 꼬리의 급수도 수렴한다. 이것을 $B$의 정의와 (1)에 넣으면
$$
\begin{aligned}
&S(N) - \ln \ln N - B \\
&\quad = \frac{R(N)}{\ln N} + \sum_{n=N}^{\infty} (v_n - u_n) \\
&\qquad - \sum_{n=N}^{\infty} R(n)\, w_n
\end{aligned}
$$
이다. 세 항을 따로 누른다.

- (2)에 의해 $|R(N)|/\ln N < 3/\ln N$이다.
- $n \ge N$이면 $\ln N \le \ln n$이고 $n^2 \ge n(n - 1)$이므로 (2)에 의해 $0 < v_n - u_n < \frac{1}{(\ln N)^2}\bigl(\frac{1}{n - 1} - \frac{1}{n}\bigr)$이다. (가)를 $f(n) = \frac{1}{n-1}$, $a = N$에 쓰면 $N - 1 \le k$인 정수 $k$에서 $\sum_{n=N}^{k} \bigl(\frac{1}{n-1} - \frac{1}{n}\bigr) = \frac{1}{N - 1} - \frac{1}{k} \le \frac{1}{N - 1}$이다($k = N - 1$이면 빈 합). 따라서 꼬리의 부분합은 모두 $\frac{1}{(N-1)(\ln N)^2}$ 이하이고, 급수의 합의 (4)의 (ii)에 의해 $0 \le \sum_{n=N}^{\infty} (v_n - u_n) \le \frac{1}{(N - 1)(\ln N)^2}$이다. $N - 1 \ge 1$이고 자연로그의 (6)에 의해 $\ln N \ge \ln 2 > \frac{1}{2}$이므로 $(N - 1) \ln N > \frac12$이고, 따라서 $\frac{1}{(N - 1)(\ln N)^2} < \frac{2}{\ln N}$이다.
- (가)를 $f(n) = 1/\ln n$, $a = N$에 쓰면 $\sum_{n=N}^{k} w_n = \frac{1}{\ln N} - \frac{1}{\ln(k + 1)} < \frac{1}{\ln N}$이므로 급수의 합의 (4)의 (ii)에 의해 $\sum_{n=N}^{\infty} w_n \le \frac{1}{\ln N}$이다. 급수의 합의 (5), (4)의 (i), (3)에 의해
$$
\begin{aligned}
\Bigl| \sum_{n=N}^{\infty} R(n)\, w_n \Bigr| &\le \sum_{n=N}^{\infty} |R(n)|\, w_n \\
&\le 3 \sum_{n=N}^{\infty} w_n \le \frac{3}{\ln N}
\end{aligned}
$$
이다.

[[absolute-value|절댓값]]의 삼각부등식으로 셋을 모으면 $|S(N) - \ln \ln N - B| < \frac{3}{\ln N} + \frac{2}{\ln N} + \frac{3}{\ln N} = \frac{8}{\ln N}$이다. $\ln N > \frac12$이므로 $\frac{8}{\ln N} < 16$이다.

**(5)** $j$번째 항이 $x_j = S(j + 1) - \ln \ln(j + 1)$인 수열이 1부터 다시 번호 붙인 수열이다. $\varepsilon$을 양의 실수라 하자. 로그의 성질의 (5)에 의해 양의 실수 $K$가 있어 $K < x$인 모든 양의 실수 $x$에서 $8/\varepsilon < \ln x$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < J$인 자연수 $J$가 있다. $j \ge J$인 자연수 $j$에서 $K < j + 1$이므로 $0 < 8/\varepsilon < \ln(j + 1)$이고, (4)에 의해 $|x_j - B| < 8/\ln(j + 1) < \varepsilon$이다. 따라서 $(x_j)$는 $B$로 수렴한다.
:::

## 예시와 반례

:::example[N = 1000 에서의 크기]
계산하면 $S(1000) - \ln \ln 1000 \approx 0.2654$이고, $S(100) - \ln \ln 100 \approx 0.2756$, $S(10^6) - \ln \ln 10^6 \approx 0.2615$입니다. Villarino 의 해설은 메르텐스가 계산한 값으로 $B \approx 0.2614972128$을 적습니다. 그 값으로 보면 $N = 1000$에서의 실제 오차는 약 $0.004$이고, (4)가 보장하는 한계 $8/\ln 1000 \approx 1.158$보다 훨씬 작습니다. (4)의 상수 $8$은 증명에서 셋을 따로 누른 거친 값입니다.
:::

:::counterexample[단조가 아닌 차의 수열]
$S(N) - \ln \ln N$이 $B$를 향해 한 방향으로 움직인다고 생각하기 쉽지만 $N = 6, 7, 8$에서 오르내립니다. $7$은 소수이므로 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (ii)에 의해 $S(7) = S(6) + \tfrac17$이고, $x_N = S(N) - \ln \ln N$으로 두면
$$
x_7 - x_6 = \tfrac17 - v_6
$$
입니다. (2)에 의해 $v_6 < 1/(6 \ln 6)$이고, [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 > \tfrac12$, $\ln 3 > 1 - \tfrac13 = \tfrac23$이므로 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln 6 = \ln 2 + \ln 3 > \tfrac76$입니다. 그래서 $v_6 < \tfrac17$이고 차는 양수입니다. 반면 $8$은 소수가 아니므로 $S(8) = S(7)$이고 $x_8 - x_7 = -v_7 < 0$입니다. 계산하면 $x_6 \approx 0.4501$, $x_7 \approx 0.5105$, $x_8 \approx 0.4441$입니다.
:::

## 역사와 맥락

Villarino 는 메르텐스가 1874년 논문에서 이 정리를 명시적인 오차와 함께 증명했다고 적습니다. 그 해설에 따르면 오늘날의 증명은 주어진 합에 부분합 공식을 바로 쓰는 것이고, 메르텐스 자신은 수렴하는 "소수 제타 함수" $\sum_p p^{-1-\rho}$에서 출발해 $\rho \to 0^+$일 때의 나머지를 살폈으며, 그 과정에서 이산 부분합과 망원 합을 거듭 썼습니다. 이 항목의 증명은 앞의 길을 적분 없이 이산 부분합으로 따른 것입니다. Meštrović 는 이 극한 상수를 마이셀–메르텐스 상수라 부른다고 적습니다.

## 확인 질문

:::check[$N = 2$ 에서 (1)의 양쪽은 무엇인가?]
$S(2) = \tfrac12$이므로 왼쪽은 $\tfrac12 - \ln \ln 2$입니다. 오른쪽의 두 합은 빈 합이고 $R(2) = \tfrac{\ln 2}{2} - \ln 2 = -\tfrac{\ln 2}{2}$이므로 $1 - \ln \ln 2 + R(2)/\ln 2 = 1 - \ln \ln 2 - \tfrac12$로 같습니다.
:::

:::check[$\sum_{n=2}^{N-1} w_n$ 은 얼마인가?]
$w_n = \tfrac{1}{\ln n} - \tfrac{1}{\ln(n + 1)}$의 합이므로 [[telescoping-sum|망원 합]]으로 $\tfrac{1}{\ln 2} - \tfrac{1}{\ln N}$입니다($N = 2$이면 $0$). 이것이 $N$에 상관없이 $\tfrac{1}{\ln 2}$보다 작아서 $R(n)$이 줄어들지 않아도 $\sum R(n) w_n$이 수렴합니다.
:::
