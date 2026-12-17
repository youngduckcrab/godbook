---
title: 드무아브르–라플라스 국소 극한 정리
title_en: Local de Moivre–Laplace Theorem
aliases: [국소 극한 정리, 이항확률의 국소 근사, local limit theorem for binomial distributions, de Moivre–Laplace local theorem]
kind: theorem
field: probability
msc: ["60F05", "60E05", "41A60"]
level: undergrad
summary: 0 < p < 1, s = √(npq), x_k = (k − np)/s 로 두면 2|x_k| ≤ s 인 정수 k 에서 |ln(s b_{n,p}(k)/φ(x_k))| 이 ((3/2)|x_k|³ + |x_k|)/s + 1/(6s²) 이하라는 명시적 어림을 보이고, 그것으로 |k − np| ≤ As 인 모든 k 에서 비 s b_{n,p}(k)/φ(x_k) 가 1 에 고르게 가깝다는 것(식으로 정한 N 과 함께)과, |k_n − np − x√(npq)| ≤ 1 이면 √(npq) b_{n,p}(k_n) 이 φ(x) 로 수렴한다는 것을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, square-root-exists, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, floor-function, sequence, limit-of-sequence, binomial-distribution, standard-normal-density, mode-of-binomial-distribution, logarithm-quadratic-bounds, stirling-bound-for-binomial-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, Theorem 9.1 과 그 앞뒤 (p.328–329, prob.txt 줄 16585–16626); 9.1절 Example 9.1 뒤 문단 (p.329, prob.txt 줄 16669–16674); 9.1절 끝의 Historical Remarks (p.336–337, prob.txt 줄 16986–17042)"
    checked: original
    note: "출처 Theorem 9.1(p.328)은 ⟨a⟩ 를 a 에 가장 가까운 정수로 두고 lim √(npq) b(n, p, ⟨np + x√(npq)⟩) = φ(x) 라고 진술한다. 증명은 스털링 공식으로 할 수 있다고 하고, x = 0 이고 np 가 정수인 경우만 기호 ∼ 로 계산해 1/√(2π) 를 얻는다(p.328–329). 이 항목의 (4)는 그 진술을 가장 가까운 정수 대신 |k_n − np − x√(npq)| ≤ 1 인 정수열로 넓힌 것이고, ⌊np + x√(npq)⌋ 도 출처의 ⟨np + x√(npq)⟩ 도 이 조건을 만족한다. 이 항목은 모든 x 와 모든 0 < p < 1 에서 (1)의 명시적 어림을 거쳐 증명한다. 확인 질문 '(4)에서 $x = 0$이고 $np$가 정수이면 $k_n$으로 무엇을 잡을 수 있는가?'는 출처가 계산하는 그 경우이다. 예시 '$n = 100$, $p = 1/2$, $k = 50$에서 (1)이 주는 범위'는 출처 p.329 의 프로그램 CLTBernoulliLocal 문단이 어림 .0798, 실제 .0796 으로 적는 확률과 같은 대상이고, 확인 질문 '$n = 36$, $p = 1/6$에서 $k = 12$는 (1)의 가정을 만족하는가?'는 같은 문단의 주사위 36번 예와 같은 n, p 이다. 출처의 Historical Remarks(p.336–337)는 베르누이 시행에 대한 이 극한 정리를 드무아브르가 처음 증명해 The Doctrine of Chances 에 실었고, 그 증명이 지금 스털링 공식이라 부르는 계승의 어림을 썼다고 적는다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.3절 Conclusion 의 (35) (p.8, cerf.txt 줄 442–445); 3절 de Moivre–Laplace theorem 의 첫머리와 (83), (89) 와 그 뒤 문단 (p.13–17, cerf.txt 줄 803–1086); 1절 Introduction (p.3–4, cerf.txt 줄 90–108, 151–154)"
    checked: original
    note: "출처 (35)(p.8)는 p = 1/2 에서 lim √(nπ) P(S_{2n} = n) = 1 이 스털링 공식에서 따른다고 적는다. 출처 3절은 Feller 를 따라 가운데 항의 번호 m = np + δ, −q < δ ≤ p 를 두고, 부등식 (83)(p.15)과 (89)(p.16)에 √(2πnpq) P(S_n = m) 을 인수로 남긴 채 p.17 에서 'The two non-asymptotic inequalities (83) and (89) together imply the limit of de Moivre–Laplace' 라고 적는다. 그 결론에는 lim √(2πnpq) P(S_n = m) = 1 이 필요한데, 3절(줄 803–1086)에서 검색어 lim, Stirling, central, 2πnpq P (Sn = m) 으로 찾아도 이 극한의 증명은 없고, p = 1/2 의 (35)는 일반 p 의 이 극한을 주지 않는다. 이 항목의 (1)과 (4)는 일반 p 에서 이 극한을 덮는다. 출처 1절(p.3)은 Breiman 의 증명이 고른 전개를 쓴다고 적고, p.4 는 Breiman 과 Feller 의 증명이 스털링 공식에 기댄다고 적는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 예의 어림 상수와 G-S 주사위 예의 값을 다시 계산"
updated: 2026-12-17
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm]]의 것이고, 지수함수 $\exp$는 [[exponential-function]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 수열과 그 극한은 [[sequence|수열]]과 [[limit-of-sequence|수열의 극한]]의 것이다.

$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하자. 자연수 $n$과 정수 $k$에 대하여
$$
s = \sqrt{npq}, \qquad x_k = \frac{k - np}{s}
$$
로 두고($s$와 $x_k$는 $n$에 따라 정해진다), 양의 실수 $A$에 대하여
$$
B_n(A) = \frac{\frac32 A^3 + A}{s} + \frac{1}{6s^2}
$$
으로 둔다. 여기서 $s$는 이 항목에서 $\sqrt{npq}$의 이름이고, [[stirling-sequence|스털링 수열]] $(s_n)$과는 다르다. $B_n(A)$는 이 항목에서 정하는 이름이다. $0 < s$이므로 $|x_k| \le A$인 것은 정확히 $|k - np| \le As$일 때이다.

1. (한 점의 어림) 자연수 $n$과 정수 $k$가 $2|x_k| \le s$를 만족하면 $1 \le k \le n - 1$이고 $0 < b_{n,p}(k)$이며
   $$
   \begin{aligned}
   &\Bigl|\ln\frac{s\,b_{n,p}(k)}{\varphi(x_k)}\Bigr| \\
   &\quad \le \frac{\frac32|x_k|^3 + |x_k|}{s} + \frac{1}{6s^2}
   \end{aligned}
   $$
   이다.
2. (명시적 어림) $A$를 양의 실수, $n$을 $s \ge 2A$인 자연수라 하자. $|k - np| \le As$인 모든 정수 $k$에서 $1 \le k \le n - 1$이고
   $$
   \Bigl|\ln\frac{s\,b_{n,p}(k)}{\varphi(x_k)}\Bigr| \le B_n(A)
   $$
   이며
   $$
   \begin{aligned}
   &|s\,b_{n,p}(k) - \varphi(x_k)| \\
   &\quad \le \bigl(\exp(B_n(A)) - 1\bigr)\,\varphi(x_k)
   \end{aligned}
   $$
   이다.
3. (고른 꼴) $A$와 $\varepsilon$을 양의 실수라 하고 $L = \ln(1 + \varepsilon)$으로 두자. $C$를 세 수
   $$
   4A^2, \quad \Bigl(\frac{3A^3 + 2A}{L}\Bigr)^2, \quad \frac{1}{3L}
   $$
   가운데 가장 큰 것이라 하고 $N = \lfloor C/(pq) \rfloor + 1$로 두면, $N$은 자연수이고 $n \ge N$인 모든 자연수 $n$에서 $s \ge 2A$이고 $B_n(A) < L$이다. 따라서 $n \ge N$이고 $|k - np| \le As$인 모든 정수 $k$에서
   $$
   \Bigl|\frac{s\,b_{n,p}(k)}{\varphi(x_k)} - 1\Bigr| < \varepsilon,
   $$
   곧 $|s\,b_{n,p}(k) - \varphi(x_k)| < \varepsilon\,\varphi(x_k)$이다. 특히 모든 양의 실수 $A$, $\varepsilon$에 대하여 자연수 $N$이 있어, $n \ge N$이고 $|k - np| \le A\sqrt{npq}$인 모든 자연수 $n$과 정수 $k$에서 위 부등식이 성립한다.
4. (점별 꼴) $x$를 실수라 하고, $(k_n)$을 모든 자연수 $n$에서
   $$
   \bigl|k_n - np - x\sqrt{npq}\bigr| \le 1
   $$
   을 만족하는 정수의 수열이라 하자. 그러면 $n$번째 항이 $\sqrt{npq}\,b_{n,p}(k_n)$인 수열은 $\varphi(x)$로 수렴한다. $k_n = \lfloor np + x\sqrt{npq} \rfloor$인 수열은 이 조건을 만족한다.
:::

:::english
The binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions, and the standard normal density $\varphi(x)$ is as in its entry. The natural logarithm $\ln$, the exponential function $\exp$, the floor $\lfloor x \rfloor$, sequences and their limits are as in their entries.

Let $p$ be a real number with $0 < p < 1$ and $q = 1 - p$. For a natural number $n$ and an integer $k$ put
$$
s = \sqrt{npq}, \qquad x_k = \frac{k - np}{s}
$$
(both depend on $n$), and for a positive real number $A$ put
$$
B_n(A) = \frac{\frac32 A^3 + A}{s} + \frac{1}{6s^2}.
$$
Here $s$ is the name of $\sqrt{npq}$ in this entry and differs from the Stirling sequence $(s_n)$; $B_n(A)$ is a name fixed in this entry. Since $0 < s$, $|x_k| \le A$ holds exactly when $|k - np| \le As$.

1. (Bound at one point) If a natural number $n$ and an integer $k$ satisfy $2|x_k| \le s$, then $1 \le k \le n - 1$, $0 < b_{n,p}(k)$ and
   $$
   \begin{aligned}
   &\Bigl|\ln\frac{s\,b_{n,p}(k)}{\varphi(x_k)}\Bigr| \\
   &\quad \le \frac{\frac32|x_k|^3 + |x_k|}{s} + \frac{1}{6s^2}.
   \end{aligned}
   $$
2. (Explicit bound) Let $A$ be a positive real number and $n$ a natural number with $s \ge 2A$. For every integer $k$ with $|k - np| \le As$ we have $1 \le k \le n - 1$,
   $$
   \Bigl|\ln\frac{s\,b_{n,p}(k)}{\varphi(x_k)}\Bigr| \le B_n(A),
   $$
   and
   $$
   \begin{aligned}
   &|s\,b_{n,p}(k) - \varphi(x_k)| \\
   &\quad \le \bigl(\exp(B_n(A)) - 1\bigr)\,\varphi(x_k).
   \end{aligned}
   $$
3. (Uniform form) Let $A$ and $\varepsilon$ be positive real numbers and put $L = \ln(1 + \varepsilon)$. Let $C$ be the largest of the three numbers
   $$
   4A^2, \quad \Bigl(\frac{3A^3 + 2A}{L}\Bigr)^2, \quad \frac{1}{3L},
   $$
   and put $N = \lfloor C/(pq) \rfloor + 1$. Then $N$ is a natural number, and for every natural number $n \ge N$ we have $s \ge 2A$ and $B_n(A) < L$. Hence for $n \ge N$ and every integer $k$ with $|k - np| \le As$,
   $$
   \Bigl|\frac{s\,b_{n,p}(k)}{\varphi(x_k)} - 1\Bigr| < \varepsilon,
   $$
   that is, $|s\,b_{n,p}(k) - \varphi(x_k)| < \varepsilon\,\varphi(x_k)$. In particular, for all positive real numbers $A$ and $\varepsilon$ there is a natural number $N$ such that this inequality holds for all natural numbers $n \ge N$ and all integers $k$ with $|k - np| \le A\sqrt{npq}$.
4. (Pointwise form) Let $x$ be a real number and $(k_n)$ a sequence of integers with
   $$
   \bigl|k_n - np - x\sqrt{npq}\bigr| \le 1
   $$
   for every natural number $n$. Then the sequence whose $n$-th term is $\sqrt{npq}\,b_{n,p}(k_n)$ converges to $\varphi(x)$. The sequence $k_n = \lfloor np + x\sqrt{npq} \rfloor$ satisfies this condition.
:::

## 직관

이항확률 $b_{n,p}(k)$의 막대들을 가로로 $1/s$배, 세로로 $s$배 하면, 곧 $k$를 표준화한 자리 $x_k$에 높이 $s\,b_{n,p}(k)$를 세우면, 막대 끝이 $n$이 클 때 하나의 곡선 $\varphi(x)$ 가까이에 놓입니다. 이 정리는 그것을 비 $s\,b_{n,p}(k)/\varphi(x_k)$의 로그로 잽니다.

[[stirling-bound-for-binomial-probability|이항확률의 스털링 꼴]]은 $\ln\bigl(s\,b_{n,p}(k)\bigr)$을 $-\ln\sqrt{2\pi}$에서 지수 부분 $G$와 제곱근 부분을 빼고 스털링 공식의 나머지를 더한 것으로 정확히 씁니다. $\ln\varphi(x_k)$는 $-\ln\sqrt{2\pi} - x_k^2/2$이므로, 비의 로그는 세 덩어리 $x_k^2/2 - G$, $-\frac12\ln\bigl((1 + u)(1 + v)\bigr)$, 나머지 $\theta_n - \theta_k - \theta_{n-k}$의 합입니다. 첫째는 [[logarithm-quadratic-bounds|로그의 이차 어림]]으로 $\frac32|x_k|^3/s$ 이하, 둘째는 $|x_k|/s$ 이하, 셋째는 $1/(6s^2)$ 이하입니다. 세 덩어리가 모두 $s = \sqrt{npq}$로 나뉘어 있으므로, $|x_k|$를 $A$ 이하로 묶어 두면 $n$이 커질 때 $k$에 상관없이 한꺼번에 작아집니다. 이것이 (3)의 "고른" 꼴입니다.

가정 $2|x_k| \le s$는 $k$가 $np$에서 $np/2$보다, $n - k$가 $nq$에서 $nq/2$보다 더 벗어나지 않게 합니다. 그래서 $k$와 $n - k$가 모두 양수가 되어 스털링 꼴을 쓸 수 있고, 로그의 이차 어림을 쓸 수 있는 범위 $|u| \le 1/2$, $|v| \le 1/2$에 들어갑니다.

## 증명

:::idea
비의 로그를 스털링 꼴로 세 덩어리로 나누고, 각 덩어리를 로그의 이차 어림과 스털링 공식의 나머지 어림으로 $s$에 반비례하게 누른다. 고른 꼴은 그 어림에서 $N$을 식으로 읽고, 점별 꼴은 고른 꼴에 $\varphi$의 립시츠 부등식을 더한다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이고, 절댓값의 계산은 [[absolute-value]]의 (1), (4), (7), (9)와 [[triangle-inequality|삼각부등식]]의 (1)로 한다. $0 < p$, $0 < q$, $p + q = 1$이다. 자연수 $n$에서 $0 < npq$이므로 [[square-root-exists]]의 (1), (2)에 의해 $0 < s$이고 $s^2 = npq$이다. 또 $(p - q)^2 \ge 0$이므로 $4pq \le (p + q)^2 = 1$이고, $p^2 + q^2 \le p^2 + 2pq + q^2 = 1$이다.

**(1)의 증명.** $n$은 자연수, $k$는 정수이고 $2|x_k| \le s$라 하자. 아직 $1 \le k \le n - 1$을 모르므로 [[stirling-bound-for-binomial-probability|이항확률의 스털링 꼴]]을 쓰기 전에
$$
u = \frac{k - np}{np}, \qquad v = \frac{np - k}{nq}
$$
를 식으로 둔다. $k - np = x_k s$이고 $s/(np) = q/s$, $s/(nq) = p/s$이므로 $u = q\,x_k/s$, $v = -p\,x_k/s$이다. 따라서 $|u| = q|x_k|/s \le q/2$이고 $|v| = p|x_k|/s \le p/2$이다($|x_k|/s \le 1/2$). 그러면 $-q/2 \le u$이므로
$$
\begin{aligned}
k = np\,(1 + u) &\ge np\Bigl(1 - \frac{q}{2}\Bigr) \\
&\ge \frac{np}{2} > 0
\end{aligned}
$$
이고, 같은 계산으로 $n - k = nq\,(1 + v) \ge nq/2 > 0$이다. $k$와 $n - k$는 양의 정수이므로 $1 \le k$이고 $k \le n - 1$이다. [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (2)에 의해 $0 < b_{n,p}(k)$이다.

이제 이항확률의 스털링 꼴을 이 $n$, $k$에 쓴다. 그 항목의 $x$, $u$, $v$는 여기의 $x_k$, $u$, $v$와 같다. 그 (2)에 의해, $G$를 그 항목의 것, $\Theta = \theta_n - \theta_k - \theta_{n-k}$라 하면
$$
\begin{aligned}
&\ln\bigl(s\,b_{n,p}(k)\bigr) \\
&\quad = -\ln\sqrt{2\pi} - G \\
&\qquad - \frac12\ln\bigl((1 + u)(1 + v)\bigr) + \Theta
\end{aligned}
$$
이다. 한편 $\varphi(x_k) = (\sqrt{2\pi})^{-1}\exp(-x_k^2/2)$이므로 [[laws-of-logarithm|로그의 법칙]]의 (1), (2)와 [[exponential-function]]의 (1)($\ln(\exp(y)) = y$)에 의해 $\ln\varphi(x_k) = -\ln\sqrt{2\pi} - x_k^2/2$이다. 로그의 법칙의 (2)로 빼면
$$
\begin{aligned}
&\ln\frac{s\,b_{n,p}(k)}{\varphi(x_k)} = \Bigl(\frac{x_k^2}{2} - G\Bigr) \\
&\quad - \frac12\ln\bigl((1 + u)(1 + v)\bigr) + \Theta
\end{aligned}
$$
이다. 세 덩어리를 차례로 어림한다.

첫째 덩어리. $|u| \le 1/2$, $|v| \le 1/2$이므로 $-1 < u \le 1$, $-1 < v \le 1$이고, [[logarithm-quadratic-bounds|로그의 이차 어림]]의 (1)에 의해
$$
\begin{aligned}
r_u &= (1 + u)\ln(1 + u) - u - \frac{u^2}{2}, \\
r_v &= (1 + v)\ln(1 + v) - v - \frac{v^2}{2}
\end{aligned}
$$
로 두면 $|r_u| \le \frac32|u|^3$, $|r_v| \le \frac32|v|^3$이다. 이항확률의 스털링 꼴의 (1)의 (i), (ii)에 의해
$$
\begin{aligned}
G &= (np\,u + nq\,v) \\
&\quad + \tfrac12(np\,u^2 + nq\,v^2) \\
&\quad + np\,r_u + nq\,r_v \\
&= \tfrac12 x_k^2 + np\,r_u + nq\,r_v
\end{aligned}
$$
이고, 그 (1)의 (iii)과 $p^2 + q^2 \le 1$에 의해
$$
\begin{aligned}
\Bigl|G - \frac{x_k^2}{2}\Bigr| &\le \frac32\bigl(np|u|^3 + nq|v|^3\bigr) \\
&= \frac{3|x_k|^3(p^2 + q^2)}{2s} \\
&\le \frac{3|x_k|^3}{2s}
\end{aligned}
$$
이다.

둘째 덩어리. 로그의 이차 어림의 (2)에 의해 $|\ln(1 + u)| \le 2|u|$, $|\ln(1 + v)| \le 2|v|$이고, 로그의 법칙의 (1)에 의해 $\ln\bigl((1 + u)(1 + v)\bigr) = \ln(1 + u) + \ln(1 + v)$이므로
$$
\begin{aligned}
&\Bigl|\frac12\ln\bigl((1 + u)(1 + v)\bigr)\Bigr| \\
&\quad \le |u| + |v| = \frac{|x_k|}{s}
\end{aligned}
$$
이다($q + p = 1$).

셋째 덩어리. 이항확률의 스털링 꼴의 (3)에 의해 $-\frac{1}{12k} - \frac{1}{12(n - k)} < \Theta < \frac{1}{12n}$이다. $k \ge np/2$, $n - k \ge nq/2$이므로
$$
\begin{aligned}
&\frac{1}{12k} + \frac{1}{12(n - k)} \\
&\quad \le \frac{1}{6np} + \frac{1}{6nq} = \frac{1}{6s^2}
\end{aligned}
$$
이고, $4pq \le 1$에서 $npq \le n/4$이므로 $\frac{1}{12n} < \frac{4}{6n} \le \frac{1}{6npq} = \frac{1}{6s^2}$이다. 따라서 $|\Theta| < 1/(6s^2)$이다.

세 어림을 삼각부등식으로 더하면 (1)이다.

**(2)의 증명.** $|k - np| \le As$이면 $|x_k| \le A$이고, $2|x_k| \le 2A \le s$이므로 (1)을 쓸 수 있다. 따라서 $1 \le k \le n - 1$이다. $0 \le |x_k| \le A$이므로 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $|x_k|^3 \le A^3$이고, (1)의 오른쪽은 $B_n(A)$ 이하이다.

$y = \ln\bigl(s\,b_{n,p}(k)/\varphi(x_k)\bigr)$로 두면 [[exponential-function]]의 (1)($\exp(\ln a) = a$)에 의해 $s\,b_{n,p}(k) = \varphi(x_k)\exp(y)$이다. $|\exp(y) - 1| \le \exp(|y|) - 1$임을 보인다. $y \ge 0$이면 지수함수가 순증가이고 $\exp(0) = 1$이므로([[exponential-function]]의 (1), (2)) $\exp(y) \ge 1$이어서 두 쪽이 같다. $y < 0$이면 $|y| = -y$이고, [[laws-of-exponential-function|지수함수의 성질]]의 (4)에 의해 $\exp(y) \ge 1 + y$, $\exp(-y) \ge 1 - y$이므로 $\exp(y) + \exp(-y) \ge 2$, 곧 $1 - \exp(y) \le \exp(-y) - 1$이다. $\exp(y) < 1$이므로 왼쪽은 $|\exp(y) - 1|$이다. 지수함수가 증가이므로 $\exp(|y|) \le \exp(B_n(A))$이고, $0 < \varphi(x_k)$([[standard-normal-density|표준정규 밀도함수]]의 (1))이므로
$$
\begin{aligned}
&|s\,b_{n,p}(k) - \varphi(x_k)| \\
&\quad = \varphi(x_k)\,|\exp(y) - 1| \\
&\quad \le \bigl(\exp(B_n(A)) - 1\bigr)\varphi(x_k)
\end{aligned}
$$
이다.

**(3)의 증명.** $1 < 1 + \varepsilon$이고 [[natural-logarithm]]의 (1)($\ln 1 = 0$)과 (3)(순증가)에 의해 $0 < L$이다. $C \ge 4A^2 > 0$이므로 $0 < C/(pq)$이고, [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $0 \le \lfloor C/(pq) \rfloor$이므로 $N$은 자연수이다. 자연수 $n \ge N$이면 바닥 함수의 (1)에 의해 $C/(pq) < N \le n$이므로 $C < npq = s^2$이다. 양수의 제곱근은 순증가이므로([[square-root-exists]]의 (2)) 다음이 나온다.

- $4A^2 < s^2$에서 $2A < s$이다.
- $\bigl((3A^3 + 2A)/L\bigr)^2 < s^2$에서 $(3A^3 + 2A)/L < s$이고, $\bigl(\frac32 A^3 + A\bigr)/s < L/2$이다.
- $1/(3L) < s^2$에서 $1/(6s^2) < 3L/6 = L/2$이다.

따라서 $B_n(A) < L$이다. 이제 $|k - np| \le As$이면 (2)의 증명에서 $y$로 둔 수가 $|y| \le B_n(A) < L$을 만족하고, 지수함수가 순증가이며 $\exp(L) = 1 + \varepsilon$이므로
$$
\begin{aligned}
&\Bigl|\frac{s\,b_{n,p}(k)}{\varphi(x_k)} - 1\Bigr| = |\exp(y) - 1| \\
&\quad \le \exp(|y|) - 1 < \varepsilon
\end{aligned}
$$
이다. 양변에 $\varphi(x_k) > 0$을 곱하면 둘째 꼴이다. 마지막 문장은 이 $N$이 그런 자연수라는 것이다.

**(4)의 증명.** 먼저 $t = np + x\sqrt{npq}$로 두면 바닥 함수의 (3)에 의해 $0 \le t - \lfloor t \rfloor < 1$이므로 $|\lfloor t \rfloor - t| \le 1$이다. 이것이 마지막 문장이다.

$\varepsilon$을 양의 실수라 하고 $\eta = \varepsilon\sqrt{2\pi}/2$, $A = |x| + 1$로 두자. $0 < \eta$이다. (3)을 $A$와 $\eta$에 써서 얻는 자연수를 $N_1$이라 하고, $N_2 = \lfloor (1 + \eta^{-2})/(pq) \rfloor + 1$로 두면 (3)의 증명과 같이 $N_2$는 자연수이고 $n \ge N_2$인 자연수 $n$에서 $1 + \eta^{-2} < npq$이다. $M = N_1 + N_2$로 둔다.

$n \ge M$인 자연수 $n$을 잡고 $s = \sqrt{npq}$, $k = k_n$이라 하자. $1 < s^2$이고 $\eta^{-2} < s^2$이므로 $1 < s$이고 $1/\eta < s$, 곧 $1/s < \eta$이다. 가정에 의해
$$
|x_k - x| = \frac{|k - np - xs|}{s} \le \frac{1}{s} < 1
$$
이므로 $|x_k| \le |x| + |x_k - x| < |x| + 1 = A$, 곧 $|k - np| \le As$이다. $n \ge N_1$이므로 (3)에 의해 $|s\,b_{n,p}(k) - \varphi(x_k)| < \eta\,\varphi(x_k)$이고, [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 $\varphi(x_k) \le 1/\sqrt{2\pi}$이다. 그 (4)의 립시츠 부등식에 의해
$$
\begin{aligned}
|\varphi(x_k) - \varphi(x)| &\le \frac{|x_k - x|}{\sqrt{2\pi}} \\
&\le \frac{1}{s\sqrt{2\pi}} < \frac{\eta}{\sqrt{2\pi}}
\end{aligned}
$$
이다. 삼각부등식으로
$$
\begin{aligned}
&|s\,b_{n,p}(k) - \varphi(x)| \\
&\quad < \frac{\eta}{\sqrt{2\pi}} + \frac{\eta}{\sqrt{2\pi}} = \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양의 실수였으므로 [[limit-of-sequence|수열의 극한]]의 정의에 의해 수열은 $\varphi(x)$로 수렴한다.
:::

## 예시와 반례

:::example[$p = 1/2$, $A = 1$, $\varepsilon = 0.1$에서 (3)의 $N$]
$L = \ln 1.1 = 0.095310\ldots$이고, 세 수는 $4$, $(5/L)^2 = 2752.0\ldots$, $1/(3L) = 3.497\ldots$이므로 $C = (5/L)^2$입니다. $C/(pq) = 4C = 11008.0\ldots$이므로 $N = 11009$입니다. (3)은 $n \ge 11009$이고 $|k - n/2| \le \sqrt{n}/2$인 모든 $k$에서 비 $s\,b_{n,1/2}(k)/\varphi(x_k)$가 $0.9$와 $1.1$ 사이에 있다고 말합니다. $N$은 증명에서 식으로 읽은 것이므로 넉넉합니다. 계산해 보면 $n = 100$에서 이미 $|x_k| \le 1$인 모든 $k$에서 비의 로그의 절댓값이 $0.0025$ 이하입니다.
:::

:::example[$n = 100$, $p = 1/2$, $k = 50$에서 (1)이 주는 범위]
$s = 5$, $x_{50} = 0$이므로 (1)의 오른쪽은 $1/(6 \cdot 25) = 1/150$입니다. 따라서
$$
\begin{aligned}
&\frac{\varphi(0)}{5}\exp\Bigl(-\frac{1}{150}\Bigr) \le b_{100,1/2}(50) \\
&\qquad \le \frac{\varphi(0)}{5}\exp\Bigl(\frac{1}{150}\Bigr)
\end{aligned}
$$
이고, 수로는 $0.079258\ldots \le b_{100,1/2}(50) \le 0.080322\ldots$입니다. 실제 값은 $0.079589\ldots$입니다.
:::

:::counterexample[$n = 100$, $p = 1/2$, $k = 100$에서의 비]
$x_{100} = 10$이고 $s = 5$이므로 $2|x_{100}| = 20 > s$여서 (1)의 가정을 어기고, $A = 10$으로 잡으면 (2)의 가정 $s \ge 2A$를 어깁니다. 실제로 $5\,b_{100,1/2}(100) = 5 \cdot 2^{-100}$이고 비 $5\,b_{100,1/2}(100)/\varphi(10)$은 $5.1 \times 10^{-8}$쯤이어서 $1$과 거리가 멉니다. (3)은 $A$를 먼저 정하고 $n$을 키우는 진술이므로, 한 $n$에서 $|x_k|$가 큰 $k$에 대해서는 아무것도 말하지 않습니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 베르누이 시행에 대한 이 극한 정리를 드무아브르가 처음 증명해 *The Doctrine of Chances* 에 실었고, 그 증명이 지금 스털링 공식이라 부르는 계승의 어림을 썼다고 적습니다. Grinstead 와 Snell 은 이 정리를 스털링 공식으로 증명할 수 있다고 하고 $x = 0$이며 $np$가 정수인 경우의 계산만 보입니다. Cerf 는 Breiman 과 Feller 의 증명이 스털링 공식에 기댄다고 적고, 일반 $p$에 대해서는 가운데 항 $\sqrt{2\pi npq}\,P(S_n = m)$을 인수로 남긴 부등식으로 적분형 극한을 이끕니다. 이 항목은 스털링 공식의 명시적 어림으로 모든 $p$와 모든 $x$에서 상수를 밝혀 증명합니다.

## 확인 질문

:::check[$n = 36$, $p = 1/6$에서 $k = 12$는 (1)의 가정을 만족하는가?]
$np = 6$, $s = \sqrt{5} = 2.236\ldots$이고 $x_{12} = 6/\sqrt{5} = 2.683\ldots$입니다. $2|x_{12}| = 5.366\ldots > s$이므로 가정을 만족하지 않습니다. $2|x_k| \le s$는 $|k - 6| \le 5/2$, 곧 $k = 4, 5, 6, 7, 8$일 때입니다.
:::

:::check[(4)에서 $x = 0$이고 $np$가 정수이면 $k_n$으로 무엇을 잡을 수 있는가?]
$k_n = np$로 잡으면 $|k_n - np - 0| = 0 \le 1$이므로 조건을 만족하고, (4)는 $\sqrt{npq}\,b_{n,p}(np) \to \varphi(0) = 1/\sqrt{2\pi}$를 줍니다. $np$가 정수가 아니어도 $k_n = \lfloor np \rfloor$이 조건을 만족합니다.
:::
