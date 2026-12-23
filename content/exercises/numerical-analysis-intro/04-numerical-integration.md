---
written_by: Claude
status: reviewed
sources:
  - ref: vaes-numerical-analysis
    loc: "Exercises, notes/mainmatter/numerical_integration.typ:1065–1071 — 문제 '왼쪽 끝을 마디로 넣은 두 점 공식'의 1과 같은 종류의 문제(왼쪽 끝을 쓰는 공식의 정확한 차수를 가장 높게 하는 수 정하기)"
added: 2026-12-23
---

:::exercise[왼쪽 끝을 마디로 넣은 두 점 공식]
1. $0 < c \le 1$이고 $\alpha$, $\beta$가 실수라 하자. 모든 $f \in \mathcal{P}_2$에서 $\int_0^1 f = \alpha f(0) + \beta f(c)$인 $\alpha$, $\beta$, $c$를 모두 구하라. 이 공식은 $\mathcal{P}_3$에서도 정확한가?
2. $f : [0, 1] \to \mathbb{R}$가 $3$번 연속미분가능하고 $[0, 1]$의 모든 점에서 $|f'''| \le K$이면, 1의 공식의 오차가 $\frac{K}{216}$ 이하임을 보여라.
:::

:::solution
**1.** $f = t^0$, $t$, $t^2$을 넣으면
$$
\alpha + \beta = 1, \quad \beta c = \frac{1}{2}, \quad \beta c^2 = \frac{1}{3}
$$
이다. 뒤의 두 식에서 $c = \frac{2}{3}$이고, 이어서 $\beta = \frac{3}{4}$, $\alpha = \frac{1}{4}$이다. 거꾸로 이 값들은 세 식을 만족하므로 $\mathcal{P}_2$의 모든 원소에서 정확하다. $f = t^3$이면 적분은 $\frac{1}{4}$, 공식의 값은 $\frac{3}{4} \cdot \frac{8}{27} = \frac{2}{9}$이므로 $\mathcal{P}_3$에서는 정확하지 않다.

**2.** $p(0) = f(0)$, $p\bigl(\frac{2}{3}\bigr) = f\bigl(\frac{2}{3}\bigr)$, $p'\bigl(\frac{2}{3}\bigr) = f'\bigl(\frac{2}{3}\bigr)$인 $p \in \mathcal{P}_2$를 잡으면 [[hermite-interpolation|에르미트 보간]]의 (3)의 (ii)에 의해 $[0, 1]$의 모든 $x$에서
$$
|f(x) - p(x)| \le \frac{K}{6}\,x\Bigl(x - \frac{2}{3}\Bigr)^2
$$
이다. $p$와 $f$는 두 마디에서 값이 같으므로 공식의 값도 같고, 1에 의해 그 값은 $\int_0^1 p$이다. 따라서 오차는 $\int_0^1 (f - p)$이고, 그 절댓값은
$$
\begin{aligned}
&\frac{K}{6}\int_0^1 \Bigl(x^3 - \frac{4}{3}x^2 + \frac{4}{9}x\Bigr)\,dx \\
&\quad = \frac{K}{6}\Bigl(\frac{1}{4} - \frac{4}{9} + \frac{2}{9}\Bigr) \\
&\quad = \frac{K}{216}
\end{aligned}
$$
이하이다. $f = t^3$이면 $K = 6$으로 둘 수 있고 1의 오차 $\frac{1}{4} - \frac{2}{9} = \frac{1}{36}$이 꼭 $\frac{6}{216}$이다.
:::

:::exercise[두 공식을 섞어 정확한 차수 올리기]
$[0, 1]$에서 심프슨 공식의 값을 $\operatorname{Simp}_2(f)$, 네 점 닫힌 뉴턴–코츠 공식의 값을 $Q(f)$로 쓰자.

1. $f = t^4$에서 두 공식의 오차를 구하라.
2. 모든 $f \in \mathcal{P}_5$에서 $\int_0^1 f = \gamma\operatorname{Simp}_2(f) + (1 - \gamma)Q(f)$인 실수 $\gamma$를 구하라.
3. 2에서 얻은 다섯 점 공식의 무게를 적어라. 마디에서의 값이 절댓값 $\varepsilon$ 이하만큼 틀리면 공식의 값은 얼마까지 틀릴 수 있는가?
:::

:::solution
**1.** [[interpolatory-quadrature|보간 구적과 뉴턴–코츠 공식]]의 (3)에 의해 $Q$의 마디는 $0$, $\frac{1}{3}$, $\frac{2}{3}$, $1$이고 무게는 $\frac{1}{8}$, $\frac{3}{8}$, $\frac{3}{8}$, $\frac{1}{8}$이다. $t^4$에서
$$
\begin{aligned}
\operatorname{Simp}_2 &= \frac{1}{6}\Bigl(\frac{4}{16} + 1\Bigr) = \frac{5}{24}, \\
Q &= \frac{1}{8}\Bigl(\frac{3}{81} + \frac{48}{81} + 1\Bigr) = \frac{11}{54}
\end{aligned}
$$
이고, 적분은 $\frac{1}{5}$이다. 공식의 값은 적분보다 각각 $\frac{1}{120}$, $\frac{1}{270}$만큼 크다.

**2.** $f = t^4$에서 맞으려면 $\frac{\gamma}{120} + \frac{1 - \gamma}{270} = 0$, 곧 $9\gamma + 4(1 - \gamma) = 0$이어야 하므로 $\gamma = -\frac{4}{5}$이다. 이 $\gamma$로 충분함을 보인다. 두 공식은 모두 $\mathcal{P}_3$에서 정확하고($n = 3$인 공식은 그 항목의 (1)에 의해) 둘의 계수의 합이 $1$이므로 섞은 공식도 $\mathcal{P}_3$에서 정확하고, $t^4$에서도 정확하므로 $\mathcal{P}_4$에서 정확하다. 다섯 마디 $0$, $\frac{1}{3}$, $\frac{1}{2}$, $\frac{2}{3}$, $1$을 쓰는 공식이 $\mathcal{P}_4$에서 정확하므로 (1)의 유일성에 의해 이것은 이 마디들의 보간 구적이다. 마디가 $\frac{1}{2}$에 대하여 대칭이고 $n = 4$가 짝수이므로 (2)의 (ii)에 의해 $\mathcal{P}_5$에서 정확하다.

**3.** 심프슨 공식의 무게의 $-\frac{4}{5}$배와 $Q$의 무게의 $\frac{9}{5}$배를 더하면 마디의 순서대로
$$
\frac{11}{120}, \quad \frac{27}{40}, \quad -\frac{8}{15}, \quad \frac{27}{40}, \quad \frac{11}{120}
$$
이다. 합은 $1$이고, 절댓값의 합은 $\frac{22 + 162 + 64}{120} = \frac{31}{15}$이다. (5)에 의해 공식의 값은 $\frac{31}{15}\varepsilon$ 이하만큼 틀린다. 가운데 마디의 값이 $\varepsilon$만큼 작고 나머지 네 값이 $\varepsilon$만큼 크면 꼭 이만큼 틀린다. 무게가 모두 양수인 두 공식에서는 $\varepsilon$ 이하이다.
:::

:::exercise[두 양수의 로그 평균]
$0 < a < b$이고 $m = \dfrac{b - a}{\ln b - \ln a}$라 하자.

1. $\sqrt{ab} \le m \le \dfrac{a + b}{2}$임을 보여라.
2. 위쪽을 더 좁혀 다음을 보여라.
   $$
   m \le \frac{1}{2}\Bigl(\frac{a + b}{2} + \sqrt{ab}\Bigr)
   $$
3. $4(2 - \sqrt{3}) \le \ln 3 \le \dfrac{2\sqrt{3}}{3}$임을 보여라.
:::

:::solution
**1.** $\alpha = \ln a$, $\beta = \ln b$로 두면 $\alpha < \beta$이고 $\int_\alpha^\beta \exp = b - a$이다. $\exp$는 볼록이므로([[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (i)) [[trapezoidal-and-simpson-rules|사다리꼴 공식, 중점 공식, 심프슨 공식]]의 (5)에 의해 $\operatorname{Mid}_1 \le b - a$이다. $\exp\bigl(\frac{\alpha + \beta}{2}\bigr)$은 제곱이 $ab$인 양수이므로 $\sqrt{ab}$이고, 부등식은 $(\beta - \alpha)\sqrt{ab} \le b - a$이다. $\beta - \alpha > 0$으로 나누면 왼쪽 부등식이다.

오른쪽 부등식에는 $[\alpha, \beta]$에서의 $\exp$의 사다리꼴 공식을 쓴다. $b - a \le \operatorname{Trap}_1 = (\beta - \alpha)\frac{a + b}{2}$를 $\beta - \alpha$로 나누면 된다.

**2.** 같은 (5)에 의해 $b - a \le \operatorname{Trap}_2$이고, 그 항목의 (3)에 의해
$$
\begin{aligned}
\operatorname{Trap}_2 &= \frac{\operatorname{Trap}_1 + \operatorname{Mid}_1}{2} \\
&= \frac{\beta - \alpha}{2}\Bigl(\frac{a + b}{2} + \sqrt{ab}\Bigr)
\end{aligned}
$$
이다. $\beta - \alpha$로 나눈다.

**3.** $a = 1$, $b = 3$이면 $m = \frac{2}{\ln 3}$이다. 1에 의해 $\sqrt{3} \le \frac{2}{\ln 3}$이므로 $\ln 3 \le \frac{2}{\sqrt{3}} = \frac{2\sqrt{3}}{3}$이다. 2에 의해 $\frac{2}{\ln 3} \le \frac{2 + \sqrt{3}}{2}$이므로
$$
\ln 3 \ge \frac{4}{2 + \sqrt{3}} = 4(2 - \sqrt{3})
$$
이다. 양 끝은 약 $1.072$와 $1.155$이고 $\ln 3$은 약 $1.099$이다.
:::

:::exercise[베르누이 다항함수의 등분점에서의 값의 합]
1. $n \ge 0$이 정수이고 $m$이 자연수이면 모든 실수 $x$에서 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &m^{n-1}\sum_{k=0}^{m-1} \operatorname{Ber}_n\Bigl(\frac{x + k}{m}\Bigr) \\
   &\quad = \operatorname{Ber}_n(x)
   \end{aligned}
   $$
2. $\operatorname{Ber}_n\bigl(\frac{1}{2}\bigr) = (2^{1-n} - 1)\operatorname{Ber}_n(0)$임을 보이고, $\operatorname{Ber}_4\bigl(\frac{1}{2}\bigr)$을 구하라.
3. $n$이 짝수일 때 $\operatorname{Ber}_n\bigl(\frac{1}{3}\bigr)$을 $\operatorname{Ber}_n(0)$으로 나타내어라.
:::

:::solution
**1.** $m$을 고정하고, $x$에서의 값이 왼쪽 식인 함수를 $q_n$이라 하자. $q_n$은 다항함수이다. [[bernoulli-polynomials|베르누이 다항함수]]의 열을 정하는 세 조건을 $(q_n)_{n \ge 0}$이 만족함을 보이면 유일성에 의해 $q_n = \operatorname{Ber}_n$이다.

- $n = 0$이면 $m^{-1} \cdot m = 1$이므로 $q_0 = t^0$이다.
- $n \ge 1$이면 항마다 미분하여
  $$
  \begin{aligned}
  &q_n'(x) \\
  &\ = m^{n-1}\sum_{k=0}^{m-1} \frac{n}{m} \\
  &\qquad \cdot \operatorname{Ber}_{n-1}\Bigl(\frac{x + k}{m}\Bigr) \\
  &\ = n\,q_{n-1}(x)
  \end{aligned}
  $$
  이다.
- $n \ge 1$이면 [[change-of-variables|치환적분]]의 (3)에 의해
  $$
  \begin{aligned}
  &\int_0^1 \operatorname{Ber}_n\Bigl(\frac{x + k}{m}\Bigr)\,dx \\
  &\quad = m\int_{k/m}^{(k+1)/m} \operatorname{Ber}_n
  \end{aligned}
  $$
  이고, $0 \le k \le m - 1$에서 모두 더하면 $m\int_0^1 \operatorname{Ber}_n = 0$이다. 따라서 $\int_0^1 q_n = 0$이다.

**2.** 1에서 $m = 2$, $x = 0$으로 두면 $\operatorname{Ber}_n(0) + \operatorname{Ber}_n\bigl(\frac{1}{2}\bigr) = 2^{1-n}\operatorname{Ber}_n(0)$이다. $\operatorname{Ber}_4(0) = -\frac{1}{30}$이므로
$$
\begin{aligned}
\operatorname{Ber}_4\Bigl(\frac{1}{2}\Bigr) &= \Bigl(\frac{1}{8} - 1\Bigr)\Bigl(-\frac{1}{30}\Bigr) \\
&= \frac{7}{240}
\end{aligned}
$$
이다.

**3.** 1에서 $m = 3$, $x = 0$으로 두면
$$
\begin{aligned}
&\operatorname{Ber}_n(0) + \operatorname{Ber}_n\Bigl(\frac{1}{3}\Bigr) + \operatorname{Ber}_n\Bigl(\frac{2}{3}\Bigr) \\
&\quad = 3^{1-n}\operatorname{Ber}_n(0)
\end{aligned}
$$
이다. $n$이 짝수이면 베르누이 다항함수의 (3)에 의해 $\operatorname{Ber}_n\bigl(\frac{2}{3}\bigr) = \operatorname{Ber}_n\bigl(\frac{1}{3}\bigr)$이므로
$$
\operatorname{Ber}_n\Bigl(\frac{1}{3}\Bigr) = \frac{3^{1-n} - 1}{2}\operatorname{Ber}_n(0)
$$
이다. $n = 2$이면 $-\frac{1}{3} \cdot \frac{1}{6} = -\frac{1}{18}$이고, $\frac{1}{9} - \frac{1}{3} + \frac{1}{6}$과 같다.
:::

:::exercise[한 주기에서 본 코사인의 거듭제곱의 평균]
$m$과 $N$이 자연수이고 $f(\theta) = (\cos\theta)^{2m}$이라 하자. $A_N(f)$는 $N$개의 등분점 $\frac{2\pi j}{N}$에서의 $f$의 값의 평균이다.

1. $N \ge 2m + 1$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   A_N(f) &= \frac{1}{2\pi}\int_0^{2\pi} f \\
   &= \frac{C(2m, m)}{4^m}
   \end{aligned}
   $$
2. $N = 2m$일 때 $A_N(f)$를 구하라.
3. $m = 3$일 때 $N = 7$과 $N = 6$에서의 값을 구하라.
:::

:::solution
정수 $n$에 대하여 $\theta$에서의 값이 $\exp(in\theta)$인 함수를 $e_n$이라 하자. $\cos\theta = \frac{1}{2}(\exp(i\theta) + \exp(-i\theta))$이므로 [[binomial-theorem|이항정리]]의 (1)에 의해
$$
f = \frac{1}{4^m}\sum_{k=0}^{2m} C(2m, k)\,e_{2k-2m}
$$
이고 $f$는 차수가 $2m$ 이하인 삼각다항식이다. [[trapezoidal-rule-for-periodic-functions|주기함수의 사다리꼴 공식]]의 (2)의 (i)에 의해 $A_N(e_{2k-2m})$은 $N \mid 2k - 2m$이면 $1$, 아니면 $0$이다.

**1.** $|2k - 2m| \le 2m < N$이므로 $N$의 배수인 $2k - 2m$은 $0$뿐이고 $k = m$이다. 따라서 $A_N(f) = \frac{C(2m, m)}{4^m}$이다. $2m \le N - 1$이므로 (2)의 (ii)에 의해 이것이 적분의 평균과 같다.

**2.** $-2m$, $0$, $2m$이 모두 $N = 2m$의 배수이고 그 밖에는 없다. $k = 0$, $m$, $2m$의 항이 남아
$$
A_{2m}(f) = \frac{C(2m, m) + 2}{4^m}
$$
이다.

**3.** $C(6, 3) = 20$이므로 $N = 7$에서는 $\frac{20}{64} = \frac{5}{16}$이고 $N = 6$에서는 $\frac{22}{64} = \frac{11}{32}$이다. 뒤의 값은 직접 셈해도 $\frac{1}{6}\bigl(2 + 4 \cdot \frac{1}{64}\bigr) = \frac{11}{32}$이다. 등분점이 하나 모자라면 정확하지 않게 된다.
:::

:::exercise[중점 공식의 값 두 개를 섞기]
$f : [a, b] \to \mathbb{R}$가 $4$번 연속미분가능하고 $[a, b]$의 모든 점에서 $|f^{(4)}| \le K$라 하자. $N$은 자연수이고 $h = (b - a)/N$이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\Bigl|\operatorname{Mid}_N(f) - \int_a^b f \\
   &\qquad + \frac{h^2}{24}\bigl(f'(b) - f'(a)\bigr)\Bigr| \\
   &\quad \le \frac{(b - a)Kh^4}{640}
   \end{aligned}
   $$
2. $D = \frac{1}{3}\bigl(4\operatorname{Mid}_{2N}(f) - \operatorname{Mid}_N(f)\bigr)$이면 $\bigl|D - \int_a^b f\bigr| \le \dfrac{(b - a)Kh^4}{1536}$임을 보여라.
3. $[0, 1]$에서 $f = t^4$, $N = 1$일 때 2의 $D$와 그 오차를 구하라.
:::

:::solution
$I = \int_a^b f$, $\Delta = f'(b) - f'(a)$로 쓰자.

**1.** [[euler-maclaurin-formula|오일러–매클로린 공식]]의 (3)의 $m = 2$인 식을 $N$칸과 $2N$칸에 쓰면
$$
\begin{aligned}
\operatorname{Trap}_N &= I + \frac{h^2}{12}\Delta + r, \\
\operatorname{Trap}_{2N} &= I + \frac{h^2}{48}\Delta + r'
\end{aligned}
$$
이고 $|r| \le \frac{(b - a)Kh^4}{720}$, $|r'| \le \frac{(b - a)Kh^4}{720 \cdot 16}$이다. [[trapezoidal-and-simpson-rules|사다리꼴 공식, 중점 공식, 심프슨 공식]]의 (3)에 의해 $\operatorname{Mid}_N = 2\operatorname{Trap}_{2N} - \operatorname{Trap}_N$이므로
$$
\operatorname{Mid}_N = I - \frac{h^2}{24}\Delta + (2r' - r)
$$
이고
$$
\begin{aligned}
&|2r' - r| \\
&\quad \le (b - a)Kh^4\Bigl(\frac{1}{5760} + \frac{1}{720}\Bigr) \\
&\quad = \frac{(b - a)Kh^4}{640}
\end{aligned}
$$
이다.

**2.** 1을 $2N$칸에 쓰면 $\Delta$의 계수는 $-\frac{h^2}{96}$이고 나머지는 $\frac{(b - a)Kh^4}{640 \cdot 16}$ 이하이다. $D$에서 $\Delta$의 계수는 $\frac{1}{3}\bigl(-\frac{4h^2}{96} + \frac{h^2}{24}\bigr) = 0$이므로
$$
\begin{aligned}
|D - I| &\le \frac{(b - a)Kh^4}{3 \cdot 640}\Bigl(\frac{4}{16} + 1\Bigr) \\
&= \frac{(b - a)Kh^4}{1536}
\end{aligned}
$$
이다.

**3.** $\operatorname{Mid}_1 = \frac{1}{16}$이고 $\operatorname{Mid}_2 = \frac{1}{2}\bigl(\frac{1}{256} + \frac{81}{256}\bigr) = \frac{41}{256}$이다. 따라서
$$
D = \frac{1}{3}\Bigl(\frac{41}{64} - \frac{4}{64}\Bigr) = \frac{37}{192}
$$
이고 $I - D = \frac{1}{5} - \frac{37}{192} = \frac{7}{960}$이다. $K = 24$로 두면 2의 상계는 $\frac{24}{1536} = \frac{1}{64} = \frac{15}{960}$이다.
:::

:::exercise[제곱의 역수의 합을 끝까지 어림하기]
1. $n$이 자연수이면
   $$
   \begin{aligned}
   \sum_{j=n}^{\infty} \frac{1}{j^2} &= \frac{1}{n} + \frac{1}{2n^2} \\
   &\quad + \frac{1}{6n^3} - \theta
   \end{aligned}
   $$
   이고 $0 \le \theta \le \dfrac{1}{6n^6} + \dfrac{1}{30n^5}$인 실수 $\theta$가 있음을 보여라.
2. 처음 아홉 항의 합 $1 + \frac{1}{4} + \cdots + \frac{1}{81}$만으로 $\frac{\pi^2}{6}$을 $5 \cdot 10^{-7}$ 안에서 어림하는 식을 적어라.
:::

:::solution
**1.** $g(x) = x^{-2}$으로 두면 $g'(x) = -2x^{-3}$, $g^{(4)}(x) = 120x^{-6}$이다. 자연수 $j$마다 [[euler-maclaurin-formula|오일러–매클로린 공식]]의 (4)를 $p = j$, $q = j + 1$, $m = 2$로 쓴다. $\frac{\operatorname{Ber}_2(0)}{2!} = \frac{1}{12}$, $\frac{\operatorname{Ber}_4(0)}{4!} = -\frac{1}{720}$이므로
$$
\begin{aligned}
&\frac{g(j) + g(j + 1)}{2} \\
&\quad = \Bigl(\frac{1}{j} - \frac{1}{j + 1}\Bigr) \\
&\qquad + \frac{1}{6}\Bigl(\frac{1}{j^3} - \frac{1}{(j + 1)^3}\Bigr) - \delta_j
\end{aligned}
$$
로 $\delta_j$를 정하면 $j \le \xi \le j + 1$인 어떤 $\xi$에서 $\delta_j = \frac{1}{6}\xi^{-6}$이고, $0 < \delta_j \le \frac{1}{6j^6}$이다.

$M > n$인 정수 $M$을 잡고 $n \le j \le M - 1$에서 더하면 오른쪽의 괄호들은 차례로 지워져
$$
\begin{aligned}
&\sum_{j=n}^{M} \frac{1}{j^2} - \frac{1}{2n^2} - \frac{1}{2M^2} \\
&\quad = \frac{1}{n} - \frac{1}{M} + \frac{1}{6n^3} \\
&\qquad - \frac{1}{6M^3} - \sum_{j=n}^{M-1} \delta_j
\end{aligned}
$$
이다. $j \ge n + 1$이면 $[j - 1, j]$에서 $x^{-6} \ge j^{-6}$이므로
$$
\begin{aligned}
\sum_{j=n}^{M-1} \delta_j &\le \frac{1}{6n^6} + \frac{1}{6}\int_n^M x^{-6}\,dx \\
&\le \frac{1}{6n^6} + \frac{1}{30n^5}
\end{aligned}
$$
이다. 양수인 $\delta_j$의 부분합이 위로 유계이므로 $\delta_j$의 급수는 수렴한다. 그 합 $\theta$는 $0$ 이상이고 같은 상계를 넘지 않는다. 앞의 등식에서 $M$을 한없이 크게 하면 주어진 식이 된다.

**2.** $\sum_{j=1}^{\infty} \frac{1}{j^2} = \frac{\pi^2}{6}$이다([[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (1)과 (4)). 1을 $n = 10$으로 쓰면
$$
\theta \le \frac{10^{-6}}{6} + \frac{10^{-5}}{30} = 5 \cdot 10^{-7}
$$
이므로
$$
\begin{aligned}
&\sum_{j=1}^{9} \frac{1}{j^2} + \frac{1}{10} + \frac{1}{200} + \frac{1}{6000}
\end{aligned}
$$
은 $\frac{\pi^2}{6}$보다 작지 않고 그 차는 $5 \cdot 10^{-7}$ 이하이다. 이 수는 약 $1.64493440$이고 $\frac{\pi^2}{6}$은 약 $1.64493407$이다. 아홉 항의 합만으로는 약 $0.105$가 모자란다.
:::

:::exercise[치환으로 끝점의 뾰족함 없애기]
$I = \displaystyle\int_0^1 \frac{\sqrt{x}}{1 + x}\,dx$라 하자.

1. $x = y^2$으로 치환하여 $I = 2 - \dfrac{\pi}{2}$임을 보여라.
2. 치환한 적분에 심프슨 공식을 쓴 값 $s_N = \operatorname{Simp}_{2N}(g)$가 $|s_N - I| \le \dfrac{1}{60N^4}$을 만족함을 보여라. 여기서 $g$는 치환한 뒤의 피적분함수이다. $s_2$를 구하라.
3. 원래 적분에는 심프슨 공식의 오차의 식을 그대로 쓸 수 없는 까닭을 말하라.
:::

:::solution
**1.** $f(x) = \frac{\sqrt{x}}{1 + x}$는 $[0, 1]$에서 연속이고 $y^2$은 연속미분가능하다. [[change-of-variables|치환적분]]의 (1)에 의해
$$
\begin{gathered}
I = \int_0^1 g(y)\,dy, \\
g(y) = \frac{2y^2}{1 + y^2} = 2 - \frac{2}{1 + y^2}
\end{gathered}
$$
이다. [[numerical-integration-examples|수치적분의 예]]의 (1)에 의해 $\int_0^1 \frac{dy}{1 + y^2} = \frac{\pi}{4}$이므로 $I = 2 - \frac{\pi}{2}$이다.

**2.** $[0, 1]$에서 $u(y) = \frac{1}{1 + y^2}$이라 하면 $\operatorname{Simp}_{2N}$은 함수에 대하여 선형이고 상수함수에서 정확하므로 $s_N = 2 - 2\operatorname{Simp}_{2N}(u)$이다. 따라서
$$
\begin{aligned}
|s_N - I| &= 2\Bigl|\operatorname{Simp}_{2N}(u) - \frac{\pi}{4}\Bigr| \\
&\le 2 \cdot \frac{1}{120N^4} = \frac{1}{60N^4}
\end{aligned}
$$
이다. $N = 2$이면 같은 항목의 (1)의 값 $\frac{8011}{10200}$에서 $s_2 = 2 - \frac{8011}{5100} = \frac{2189}{5100}$이고 약 $0.4292$이다.

**3.** [[trapezoidal-and-simpson-rules|사다리꼴 공식, 중점 공식, 심프슨 공식]]의 (2)의 (ii)는 $f$가 $[0, 1]$에서 $4$번 연속미분가능하다고 가정한다. 그런데 $0 < x \le 1$이면
$$
\frac{f(x) - f(0)}{x} = \frac{1}{\sqrt{x}\,(1 + x)} \ge \frac{1}{2\sqrt{x}}
$$
이고 이 값은 $0$ 가까이에서 유계가 아니다. $f$는 $0$에서 한 번도 미분가능하지 않으므로 그 가정이 성립하지 않는다. 치환한 $g$는 모든 고계 도함수를 갖는 유리함수여서 식을 쓸 수 있다.
:::
