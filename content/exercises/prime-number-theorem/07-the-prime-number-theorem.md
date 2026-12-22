---
written_by: Claude
status: reviewed
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절, Remark 2.4 (p.5)"
    note: "문제 'n번째 소수의 크기에서 소수 정리로'와 방향이 반대인 진술이다: 출처는 소수 정리에서 n번째 소수의 크기를 얻는다."
added: 2026-12-22
---

:::exercise[소수가 15개인 구간]
$1 < x$인 실수 $x$에 대하여 $q(x) = \dfrac{|\operatorname{Pr}(x)|\ln x}{x}$로 두자. [[prime-number-theorem|소수 정리]]의 (1)은 $q(x)$가 $\infty$에서 $1$로 수렴한다는 것이다.

1. $|\operatorname{Pr}(x)| = 15$인 실수 $x$를 모두 구하여라.
2. 1의 $x$ 위에서 $q$가 순감소임을 보이고, 그런 $x$에서
   $$
   \frac{15\ln 53}{53} < q(x) \le \frac{15\ln 47}{47}
   $$
   임을 보여라. 두 수의 어림값을 구하여라.
3. $n$번째 소수를 $p_n$이라 하자. $2 \le n$이고 $x$가 $p_n$보다 작으면서 $p_n$에 가까워질 때 $q(x)$는 $q(p_n) - \dfrac{\ln p_n}{p_n}$으로 수렴함을 보여라. 이 뜀의 크기는 $n$이 커질 때 어떻게 되는가?
:::

:::solution
**1.** [[prime-number-theorem-examples|소수 정리의 예]]의 (1)의 목록을 작은 것부터 세면 $15$번째 소수는 $47$, $16$번째 소수는 $53$이다. [[sequence-of-primes|n번째 소수]]의 (3)의 (ii)에 의해 구하는 $x$는 $47 \le x < 53$인 실수 전체이다.

**2.** $h(x) = (\ln x)/x$의 도함수는 $(1 - \ln x)/x^2$이고, $e < 3$이므로([[real-power|양수의 실수 거듭제곱]]의 (8)) $3 \le x$에서 $1 < \ln x$이다. 따라서 $h$는 $[3, \infty)$에서 순감소이다([[derivative-and-monotonicity|도함수와 증가·감소]]). $47 \le x < 53$이면 $q(x) = 15h(x)$이므로 $q$는 여기서 순감소이고
$$
15h(53) < q(x) \le 15h(47)
$$
이다. 어림값은 $15h(53) = 1.1236\ldots$, $15h(47) = 1.2287\ldots$이다.

**3.** n번째 소수의 (3)의 (ii)에 의해 $p_{n-1} \le x < p_n$이면 $|\operatorname{Pr}(x)| = n - 1$이고 $q(x) = (n - 1)h(x)$이다. $h$는 연속이므로 $x$가 $p_n$의 왼쪽에서 $p_n$으로 갈 때 $q(x)$는 $(n - 1)h(p_n)$으로 수렴한다([[one-sided-limit|한쪽 극한]]). $q(p_n) = n\,h(p_n)$이므로 이 극한은 $q(p_n) - h(p_n)$이다.

뜀의 크기는 $h(p_n) = (\ln p_n)/p_n$이다. n번째 소수의 (4)에 의해 $p_n$은 어떤 실수보다도 커지고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $(\ln x)/x$는 $\infty$에서 $0$으로 수렴하므로 뜀의 크기는 $0$으로 수렴한다.
:::

:::exercise[k자리 소수의 비율]
$2 \le k$인 정수 $k$에 대하여, 십진법으로 $k$자리인 소수의 개수를 $k$자리 이하인 소수의 개수로 나눈 수를 $r_k$라 하자.

1. $r_k = 1 - \dfrac{|\operatorname{Pr}(10^{k-1})|}{|\operatorname{Pr}(10^k)|}$임을 보이고 $r_2$를 구하여라.
2. $r_k$를 1부터 다시 번호 붙인 수열의 극한을 구하여라.
:::

:::solution
**1.** $k$자리인 자연수는 $10^{k-1} \le n < 10^k$인 자연수 $n$이다. $k \ge 2$이면 $10^{k-1}$과 $10^k$은 $2$와 $5$로 나누어떨어지므로 소수가 아니다. 따라서 $k$자리인 소수는 $10^{k-1} < p \le 10^k$인 소수이고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)에 의해 그 개수는 $|\operatorname{Pr}(10^k)| - |\operatorname{Pr}(10^{k-1})|$이다. $k$자리 이하인 소수는 모두 $|\operatorname{Pr}(10^k)|$개이므로 나누면 된다. $10$ 이하인 소수는 $2, 3, 5, 7$의 네 개이고 $|\operatorname{Pr}(100)| = 25$이므로([[prime-number-theorem-examples|소수 정리의 예]]의 (1)) $r_2 = 21/25$이다.

**2.** $q(x) = |\operatorname{Pr}(x)|(\ln x)/x$로 두면 $\ln 10^k = k\ln 10$이므로
$$
\begin{aligned}
&\frac{|\operatorname{Pr}(10^{k-1})|}{|\operatorname{Pr}(10^k)|} \\
&\quad = \frac{q(10^{k-1})}{q(10^k)} \cdot \frac{1}{10} \cdot \frac{k}{k - 1}
\end{aligned}
$$
이다. $10^k$은 $k$가 커질 때 $\infty$로 발산하므로 [[prime-number-theorem|소수 정리]]의 (1)에 의해 $q(10^{k-1})$과 $q(10^k)$은 모두 $1$로 수렴하고, $k/(k - 1)$도 $1$로 수렴한다. 따라서 이 비는 $1/10$로, $r_k$는 $9/10$로 수렴한다.

$r_2 = 0.84$는 $9/10$보다 작다. $k$자리인 자연수가 $k$자리 이하인 자연수에서 차지하는 비율도 $9/10$인데, 위의 식에서 인수 $k/(k - 1)$은 $1$보다 크고 $1$로 수렴한다.
:::

:::exercise[n번째 소수의 크기에서 소수 정리로]
$n$번째 소수를 $p_n$이라 하자. [[prime-number-theorem|소수 정리]]와 거기서 나온 사실을 쓰지 않고, "$2 \le n$에서 정해진 항 $\dfrac{p_n}{n\ln n}$을 1부터 다시 번호 붙인 수열이 $1$로 수렴한다"만 가정하자.

1. $(\ln p_n)/\ln n$이 $1$로 수렴하고, $u_n = (n\ln p_n)/p_n$이 $1$로 수렴함을 보여라.
2. $3 \le x$이고 $n = |\operatorname{Pr}(x)|$이면
   $$
   \begin{aligned}
   \frac{n}{n + 1}\,u_{n+1} &< \frac{|\operatorname{Pr}(x)|\ln x}{x} \\
   &\le u_n
   \end{aligned}
   $$
   임을 보여라.
3. $\dfrac{|\operatorname{Pr}(x)|\ln x}{x}$가 $\infty$에서 $1$로 수렴함을 보여라.
:::

:::solution
**1.** $2 \le n$에서 $r_n = p_n/(n\ln n)$으로 두면 $r_n$은 양수이고 $p_n = r_n\,n\ln n$이므로 [[laws-of-logarithm|로그의 성질]]에 의해
$$
\frac{\ln p_n}{\ln n} = \frac{\ln r_n}{\ln n} + 1 + \frac{\ln(\ln n)}{\ln n}
$$
이다. $r_n$은 $1$로 수렴하고 $\ln$은 연속이므로 $\ln r_n$은 $0$으로 수렴하며, $\ln n$은 $\infty$로 발산하므로 첫째 항은 $0$으로 수렴한다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에서 $(\ln y)/y$는 $\infty$에서 $0$으로 수렴하므로 $y = \ln n$으로 두면 셋째 항도 $0$으로 수렴한다. 따라서 첫 주장이 나오고,
$$
u_n = \frac{n\ln n}{p_n} \cdot \frac{\ln p_n}{\ln n}
$$
도 $1 \cdot 1 = 1$로 수렴한다.

**2.** $h(x) = (\ln x)/x$는 도함수가 $(1 - \ln x)/x^2$이고 $e < 3$이므로 $[3, \infty)$에서 순감소이다([[derivative-and-monotonicity|도함수와 증가·감소]]). $3 \le x$이면 $n \ge 2$이고, [[sequence-of-primes|n번째 소수]]의 (3)의 (iii)에 의해 $p_n \le x < p_{n+1}$이며 $p_n \ge p_2 = 3$이다. 따라서
$$
n\,h(p_{n+1}) < n\,h(x) \le n\,h(p_n)
$$
이다. 가운데가 $|\operatorname{Pr}(x)|(\ln x)/x$이고, 오른쪽은 $u_n$, 왼쪽은 $\frac{n}{n + 1}u_{n+1}$이다.

**3.** $\varepsilon$을 양의 실수라 하자. $\frac{n}{n+1}u_{n+1}$과 $u_n$이 모두 $1$로 수렴하므로 $2$ 이상인 자연수 $N$이 있어, $N \le n$이면 두 수가 모두 $1 - \varepsilon$보다 크고 $1 + \varepsilon$보다 작다. $p_N \le x$이면 $3 \le x$이고 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (2)와 n번째 소수의 (3)의 (i)에 의해 $|\operatorname{Pr}(x)| \ge |\operatorname{Pr}(p_N)| = N$이다. 그러므로 2에 의해
$$
1 - \varepsilon < \frac{|\operatorname{Pr}(x)|\ln x}{x} < 1 + \varepsilon
$$
이다.

[[nth-prime-asymptotics|n번째 소수의 크기]]의 (3)은 소수 정리에서 이 문제의 가정을 얻으므로, 두 진술은 서로를 이끌어 낸다.
:::

:::exercise[로그 적분을 상수를 뺀 식과 견주기]
$\operatorname{Li}$를 [[logarithmic-integral|로그 적분]]이라 하자.

1. $\infty$에서의 극한에 대하여
   $$
   \lim_{x \to \infty} \Bigl(\operatorname{Li}(x) - \frac{x}{\ln x}\Bigr)\frac{(\ln x)^2}{x} = 1
   $$
   임을 보여라.
2. 실수 $a$에 대하여
   $$
   \Bigl(\frac{\operatorname{Li}(x)(\ln x - a)}{x} - 1\Bigr)\ln x
   $$
   의 $\infty$에서의 극한을 구하여라. 극한이 $0$인 $a$는 무엇인가?
:::

:::solution
**1.** $[2, \infty)$에서 $F(x) = \operatorname{Li}(x) - \dfrac{x}{\ln x}$, $g(x) = \dfrac{x}{(\ln x)^2}$로 두자. 로그 적분의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]에 의해
$$
\begin{aligned}
F'(x) &= \frac{1}{\ln x} - \frac{\ln x - 1}{(\ln x)^2} = \frac{1}{(\ln x)^2}, \\
g'(x) &= \frac{\ln x - 2}{(\ln x)^3}
\end{aligned}
$$
이다. $e < 3$이므로([[real-power|양수의 실수 거듭제곱]]의 (8)) $9 < x$이면 $2 = \ln(e^2) < \ln x$이고 $g'(x) > 0$이다.

[[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에서 $p = \frac12$로 두면 $(\ln x)/\sqrt{x}$는 $\infty$에서 $0$으로 수렴하고, $1 < x$에서 양수이다. 그 제곱의 역수가 $g(x)$이므로 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (10)의 (i)에 의해 $g$는 $\infty$에서 $\infty$로 발산한다. 또 $9 < x$에서
$$
\frac{F'(x)}{g'(x)} = \frac{\ln x}{\ln x - 2} = \frac{1}{1 - 2/\ln x}
$$
이고 이것은 $\infty$에서 $1$로 수렴한다. [[lhopital-rule-infinite-form|로피탈의 법칙 (∞/∞ 꼴)]]의 경우 (다)($a = 9$)의 (1)의 (ii)에 의해 $F(x)/g(x)$도 $\infty$에서 $1$로 수렴한다.

**2.** 주어진 식은
$$
\begin{aligned}
&\Bigl(\operatorname{Li}(x) - \frac{x}{\ln x}\Bigr)\frac{(\ln x)^2}{x} \\
&\qquad - a\,\frac{\operatorname{Li}(x)\ln x}{x}
\end{aligned}
$$
와 같다. 1과 로그 적분의 (2)에 의해 극한은 $1 - a$이다. 극한이 $0$인 것은 $a = 1$뿐이다.

$\dfrac{x}{\ln x - a}$는 어떤 $a$에서도 $\operatorname{Li}(x)$와의 비의 극한이 $1$이지만, 비와 $1$의 차에 $\ln x$를 곱해 보면 $a = 1$이 나머지와 구별된다. 이것은 $\operatorname{Li}$에 관한 말이다. 소수 정리의 (1)만으로는 $\operatorname{Li}(x)$를 $|\operatorname{Pr}(x)|$로 바꾼 식의 극한이 나오지 않는다. 그 정리가 주는 것은 $\ln x$를 곱하기 전의 식이 $0$으로 수렴한다는 것이다.
:::

:::exercise[x 이하인 소수의 평균]
$2 \le x$인 실수 $x$에 대하여 $x$ 이하인 소수의 합과 평균을
$$
S(x) = \sum_{p \le x} p, \qquad m(x) = \frac{S(x)}{|\operatorname{Pr}(x)|}
$$
로 쓰자.

1. $m(10)$을 구하여라.
2. $K$가 자연수이고 $1 \le j \le K$인 정수 $j$에 대하여 $v_j(x) = |\operatorname{Pr}(jx/K)|/|\operatorname{Pr}(x)|$로 두면, $v_j$는 $\infty$에서 $j/K$로 수렴함을 보여라.
3. $\dfrac{m(x)}{x}$가 $\infty$에서 $\dfrac12$로 수렴함을 보여라.
4. $\dfrac{S(x)\ln x}{x^2}$의 $\infty$에서의 극한을 구하여라.
:::

:::solution
**1.** $10$ 이하인 소수는 $2, 3, 5, 7$이므로 $m(10) = 17/4$이다.

**2.** $q(x) = |\operatorname{Pr}(x)|(\ln x)/x$로 두자. $2 \le x$이고 $K < x$이면 $1 < jx/K$이므로
$$
\begin{aligned}
v_j(x) &= \frac{q(jx/K)}{q(x)} \cdot \frac{j}{K} \\
&\quad \cdot \frac{\ln x}{\ln x + \ln(j/K)}
\end{aligned}
$$
이다. $x$가 $\infty$로 가면 $jx/K$도 $\infty$로 발산하므로 [[prime-number-theorem|소수 정리]]의 (1)에 의해 첫 인수는 $1$로 수렴하고, 셋째 인수도 $1$로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)).

**3.** $K$를 자연수라 하고 $v_0(x) = 0$으로 두자. $(j - 1)x/K < p \le jx/K$인 소수 $p$의 개수는 $\bigl(v_j(x) - v_{j-1}(x)\bigr)|\operatorname{Pr}(x)|$이다([[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)). 이 소수들의 합은 개수에 $(j - 1)x/K$를 곱한 것 이상이고 $jx/K$를 곱한 것 이하이다. $j = 1, \dots, K$에 대해 더하고 $x|\operatorname{Pr}(x)|$로 나누면, $w_j(x) = v_j(x) - v_{j-1}(x)$로 쓸 때
$$
\begin{aligned}
\sum_{j=1}^{K} \frac{j - 1}{K}\,w_j(x) &\le \frac{m(x)}{x} \\
&\le \sum_{j=1}^{K} \frac{j}{K}\,w_j(x)
\end{aligned}
$$
이다. 2에 의해 $w_j$는 $\infty$에서 $1/K$로 수렴하므로, 왼쪽과 오른쪽은 각각
$$
\begin{aligned}
\sum_{j=1}^{K} \frac{j - 1}{K^2} &= \frac12 - \frac{1}{2K}, \\
\sum_{j=1}^{K} \frac{j}{K^2} &= \frac12 + \frac{1}{2K}
\end{aligned}
$$
로 수렴한다. $\varepsilon$이 양의 실수이면 [[archimedean-property|아르키메데스 성질]]에 의해 $\frac{1}{2K} < \frac{\varepsilon}{2}$인 자연수 $K$를 하나 정할 수 있다. 이 $K$에서 충분히 큰 $x$마다 왼쪽은 $\frac12 - \varepsilon$보다 크고 오른쪽은 $\frac12 + \varepsilon$보다 작으므로 $\bigl|\frac{m(x)}{x} - \frac12\bigr| < \varepsilon$이다.

**4.** $1 < x$에서
$$
\frac{S(x)\ln x}{x^2} = \frac{m(x)}{x} \cdot \frac{|\operatorname{Pr}(x)|\ln x}{x}
$$
이므로 3과 소수 정리의 (1)에 의해 극한은 $\frac12 \cdot 1 = \frac12$이다.
:::

:::exercise[이웃한 소수의 간격과 ln n]
$n$번째 소수를 $p_n$이라 하고 $d_n = p_{n+1} - p_n$으로 두자. $\alpha$, $\beta$를 $0 < \alpha < 1 < \beta$인 실수라 하자.

1. $2 \le M$에서 정해진 항 $\dfrac{\ln (M-1)!}{M\ln M}$을 1부터 다시 번호 붙인 수열이 $1$로 수렴함을 보여라.
2. 자연수 $N$을 어떻게 잡아도 $N \le n$이고 $d_n < \beta\ln n$인 자연수 $n$이 있음을 보여라.
3. 자연수 $N$을 어떻게 잡아도 $N \le n$이고 $\alpha\ln n < d_n$인 자연수 $n$이 있음을 보여라.
:::

:::solution
**1.** [[bounds-for-log-factorial|계승의 로그의 어림]]의 (1)에 의해 $\ln(M - 1)! = \ln M! - \ln M$이고, 그 (2)와 (3)에 의해 $M\ln M - M \le \ln M! \le M\ln M$이다. $M\ln M$으로 나누면
$$
\begin{aligned}
1 - \frac{1}{\ln M} - \frac{1}{M} &\le \frac{\ln(M - 1)!}{M\ln M} \\
&\le 1 - \frac{1}{M}
\end{aligned}
$$
이고, 양 끝이 $1$로 수렴하므로 [[squeeze-lemma|조임 정리]]에 의해 가운데도 그렇다.

**2.** 어떤 자연수 $N$에 대하여 그런 $n$이 없다고 하자. 그러면 $N \le n$인 모든 $n$에서 $d_n \ge \beta\ln n$이다. $N < M$인 자연수 $M$에 대하여 $n = N, \dots, M - 1$에서 더하면 왼쪽은 [[telescoping-sum|망원 합]]이고, 계승의 로그의 어림의 (1)에 의해
$$
\begin{aligned}
p_M - p_N &\ge \beta\sum_{n=N}^{M-1}\ln n \\
&\ge \beta\ln(M - 1)! - \beta\ln N!
\end{aligned}
$$
이다. $M\ln M$으로 나누면
$$
\begin{aligned}
\frac{p_M}{M\ln M} &\ge \beta\,\frac{\ln(M - 1)!}{M\ln M} \\
&\quad + \frac{p_N - \beta\ln N!}{M\ln M}
\end{aligned}
$$
이다. $M$이 커질 때 왼쪽은 [[nth-prime-asymptotics|n번째 소수의 크기]]의 (3)에 의해 $1$로, 오른쪽은 1에 의해 $\beta$로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]에 의해 $1 \ge \beta$가 되어 $1 < \beta$에 어긋난다.

**3.** 어떤 자연수 $N$에 대하여 그런 $n$이 없다고 하자. 그러면 $N \le n$인 모든 $n$에서 $d_n \le \alpha\ln n$이고, $N < M$이면
$$
\begin{aligned}
p_M - p_N &\le \alpha\sum_{n=N}^{M-1}\ln n \\
&\le \alpha\ln(M - 1)!
\end{aligned}
$$
이다($\ln n \ge 0$이다). $M\ln M$으로 나누고 극한을 취하면 $1 \le \alpha$가 되어 $\alpha < 1$에 어긋난다.

소수 정리가 주는 것은 $d_n$의 평균적인 크기이다. 그래서 $d_n$이 $\beta\ln n$보다 작은 $n$과 $\alpha\ln n$보다 큰 $n$이 얼마든지 큰 곳에 있다는 것만 나오고, 충분히 큰 모든 $n$에서 $d_n$이 $\ln n$ 근처라는 말은 나오지 않는다.
:::

:::exercise[상수배 안에 있다는 것만으로는]
$0$ 이상인 어떤 정수 $k$에 대하여 $4^k < p \le 2 \cdot 4^k$인 소수 $p$ 전체의 집합을 $A$라 하고, $x$ 이하인 $A$의 원소의 개수를 $a(x)$라 하자. 예를 들어 $40$ 이하인 $A$의 원소는 $2, 5, 7, 17, 19, 23, 29, 31$이다.

1. 모든 $k$에서 $2 \cdot 4^k < p \le 4^{k+1}$인 $A$의 원소 $p$는 없음을 보여라.
2. 충분히 큰 $x$에서
   $$
   \frac{1}{16} \cdot \frac{x}{\ln x} \le a(x) < 6 \cdot \frac{x}{\ln x}
   $$
   임을 보여라.
3. $\dfrac{a(x)\ln x}{x}$가 $\infty$에서 어떤 실수로도 수렴하지 않음을 보여라.
4. 충분히 큰 $x$에서 $x < p \le 2x$인 소수가 있다는 것은 [[primes-in-short-intervals|x 와 λx 사이의 소수]]의 (3)이다. "소수"를 "$A$의 원소"로 바꾸면 어떻게 되는가?
:::

:::solution
**1.** $2 \cdot 4^k < p \le 4^{k+1}$이라 하고 $j$를 $0$ 이상인 정수라 하자. $j \le k$이면 $2 \cdot 4^j \le 2 \cdot 4^k < p$이고, $k + 1 \le j$이면 $p \le 4^{k+1} \le 4^j$이다. 어느 $j$에서도 $4^j < p \le 2 \cdot 4^j$이 아니므로 $p \notin A$이다.

**2.** $A$의 원소는 소수이므로 [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]]의 (3)에 의해 $1 < x$에서 $a(x) \le |\operatorname{Pr}(x)| < 6x/\ln x$이다.

아래 어림을 보자. x 와 λx 사이의 소수의 (2)에서 $\lambda = 2$로 두면 충분히 큰 $y$에서
$$
|\operatorname{Pr}(2y)| - |\operatorname{Pr}(y)| \ge \frac12 \cdot \frac{y}{\ln y}
$$
이다. 이것이 $K_0 < y$인 모든 $y$에서 성립하는 $1$ 이상의 실수 $K_0$을 잡고 $x > 8K_0$이라 하자. $2 \cdot 4^k \le x$인 가장 큰 정수 $k \ge 0$을 잡으면 $x < 2 \cdot 4^{k+1} = 8 \cdot 4^k$이므로 $y = 4^k$은 $y > x/8 > K_0$이고 $y < x$이다. $y < p \le 2y$인 소수는 모두 $x$ 이하인 $A$의 원소이므로
$$
\begin{aligned}
a(x) &\ge \frac12 \cdot \frac{y}{\ln y} \ge \frac12 \cdot \frac{x/8}{\ln x} \\
&= \frac{1}{16} \cdot \frac{x}{\ln x}
\end{aligned}
$$
이다.

**3.** 실수 $L$로 수렴한다고 하자. 2에 의해 $L \ge 1/16$이다. $x_k = 2 \cdot 4^k$으로 두면 $2x_k = 4^{k+1}$이고 1에 의해 $a(2x_k) = a(x_k)$이므로
$$
\begin{aligned}
&\frac{a(2x_k)\ln(2x_k)}{2x_k} \\
&\quad = \frac12 \cdot \frac{a(x_k)\ln x_k}{x_k} \cdot \frac{\ln(2x_k)}{\ln x_k}
\end{aligned}
$$
이다. $x_k$와 $2x_k$는 $k$가 커질 때 $\infty$로 발산하므로 왼쪽은 $L$로 수렴하고, $\ln(2x_k)/\ln x_k = 1 + (\ln 2)/\ln x_k$는 $1$로 수렴하므로 오른쪽은 $L/2$로 수렴한다. 따라서 $L = L/2$, 곧 $L = 0$이 되어 $L \ge 1/16$에 어긋난다.

**4.** 거짓이 된다. $x = 2 \cdot 4^k$이면 $2x = 4^{k+1}$이므로 1에 의해 $x < p \le 2x$인 $A$의 원소가 없고, 이런 $x$는 얼마든지 크다. $a(x)$는 2에 의해 $x/\ln x$의 상수배 사이에 있으므로, "$x/\ln x$의 두 상수배 사이에 있다"는 것만으로는 $x$와 $2x$ 사이에 원소가 있다는 결론이 나오지 않는다. x 와 λx 사이의 소수는 비 $|\operatorname{Pr}(x)|(\ln x)/x$가 $\infty$에서 $1$로 수렴한다는 더 강한 사실을 쓴다.
:::
