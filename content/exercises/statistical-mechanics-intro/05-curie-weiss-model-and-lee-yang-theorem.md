---
written_by: Claude
status: reviewed
added: 2026-12-31
---

:::exercise[스핀이 셋인 퀴리–바이스 모형]
스핀이 $3$개이고 $\beta = \frac{3}{2}\ln 2$, $h = \ln 2$인 퀴리–바이스 모형을 생각하자.

1. $Z^{\mathrm{cw}}_3$의 가중치를 공통인 수로 나누어 $M = 3, 1, -1, -3$일 확률을 모두 구하라.
2. $\langle M/3 \rangle$과 $\sigma_1 = 1$일 확률을 구하라.
3. $\sigma_2 = \sigma_3 = 1$이 주어졌을 때 $\sigma_1 = 1$일 조건부 확률을 두 가지 방법으로 구하라. 하나는 (1)의 가중치를 쓰고, 하나는 $\tanh$의 식을 쓴다.
:::

:::solution
**(1)** 배열 하나의 가중치는 $\exp\bigl(\frac{\beta}{6}M^2 + hM\bigr)$이다. $M^2$은 $9$이거나 $1$이고 $\exp\bigl(\frac{\beta}{6}(9 - 1)\bigr) = \exp(2\ln 2) = 4$이다. 공통인 수 $\exp\bigl(\frac{\beta}{6}\bigr)$로 나누면 배열 하나의 가중치는
$$
\begin{gathered}
M = 3:\ 4 \cdot 8 = 32, \\
M = 1:\ 2, \qquad M = -1:\ \tfrac{1}{2}, \\
M = -3:\ 4 \cdot \tfrac{1}{8} = \tfrac{1}{2}
\end{gathered}
$$
이다. [[curie-weiss-model|퀴리–바이스 모형]]의 (2)에 의해 배열의 개수는 차례로 $1, 3, 3, 1$이므로 합은 $32 + 6 + \frac{3}{2} + \frac{1}{2} = 40$이다. 확률은 차례로
$$
\frac{4}{5}, \quad \frac{3}{20}, \quad \frac{3}{80}, \quad \frac{1}{80}
$$
이다.

**(2)** 기댓값은
$$
\begin{aligned}
\langle M \rangle &= \frac{3 \cdot 32 + 6 - \frac{3}{2} - \frac{3}{2}}{40} \\
&= \frac{99}{40}
\end{aligned}
$$
이므로 $\langle M/3 \rangle = \frac{33}{40}$이다. 배열의 가중치는 스핀의 자리를 바꾸어도 그대로이므로 $\langle \sigma_1 \rangle = \langle \sigma_2 \rangle = \langle \sigma_3 \rangle = \frac{33}{40}$이다. $\langle \sigma_1 \rangle$은 $\sigma_1 = 1$일 확률의 두 배에서 $1$을 뺀 수이므로, 구하는 확률은 $\frac{1}{2}\bigl(1 + \frac{33}{40}\bigr) = \frac{73}{80}$이다.

**(3)** 스핀이 모두 $1$인 배열의 가중치는 $32$이고 $\sigma_1$만 $-1$인 배열은 $M = 1$이라 가중치가 $2$이다. 조건부 확률은 $\frac{32}{34} = \frac{16}{17}$이다. 한편 퀴리–바이스 모형의 (4)에서 $S = 2$이고 $\frac{\beta S}{3} + h = \ln 2 + \ln 2 = \ln 4$이다. $\tanh(\ln 4) = \frac{16 - 1}{16 + 1} = \frac{15}{17}$이므로 확률은 $\frac{1}{2}\bigl(1 + \frac{15}{17}\bigr) = \frac{16}{17}$이다. 두 값이 같다.
:::

:::exercise[평균 스핀을 정해 두고 외부장을 찾기]
$\beta \ge 0$이고 $0 < m < 1$이다. $m_0(\beta)$와 $\bar{m}(\beta, h)$는 평균장 방정식의 것이다.

1. $\beta = 2$일 때 $m = \frac{3}{5}$이 평균장 방정식의 해가 되는 외부장 $h$를 구하라. 이 $h$에서 $\frac{3}{5}$은 $\mathcal{M}(2, h)$에 드는가?
2. $\beta = 1$일 때에는 어떠한가?
3. $\bar{m}(\beta, h) = m$인 $h > 0$이 있는 것은 정확히 $m > m_0(\beta)$일 때이고, 이때 그런 $h$는 $\operatorname{artanh} m - \beta m$ 하나임을 증명하라.
:::

:::solution
$m = \tanh(\beta m + h)$인 것은 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (4)에 의해 정확히 $h = \operatorname{artanh} m - \beta m$일 때이다.

**(1)** $\operatorname{artanh}\frac{3}{5} = \frac{1}{2}\ln\frac{8/5}{2/5} = \ln 2$이므로 $h = \ln 2 - \frac{6}{5}$이고, 약 $-0.507$이다. $h < 0$이므로 [[mean-field-equation|평균장 방정식]]의 (3)에 의해 $\mathcal{M}(2, h)$의 원소는 음수 $-\bar{m}(2, -h)$ 하나이다. $\frac{3}{5}$은 방정식의 해이지만 $\mathcal{M}(2, h)$에 들지 않는다.

**(2)** $h = \ln 2 - \frac{3}{5}$이고 약 $0.093$이다. $h > 0$이므로 평균장 방정식의 (2)에 의해 $0$ 이상인 해는 하나뿐이고, 따라서 $\bar{m}(1, h) = \frac{3}{5}$이다. (3)에 의해 $\mathcal{M}(1, h) = \bigl\{\frac{3}{5}\bigr\}$이다.

**(3)** $\bar{m}(\beta, h) = m$이면 $m$은 방정식의 해이므로 처음에 본 대로 $h = \operatorname{artanh} m - \beta m$이다. 곧 $h$는 많아야 하나이다.

그런 $h > 0$이 있다고 하자. 평균장 방정식의 (5)에 의해 $\bar{m}(\beta, \cdot)$는 $(0, \infty)$에서 순증가이고 $h$가 $0$으로 오른쪽에서 갈 때의 극한이 $m_0(\beta)$이다. $0 < h' < \frac{h}{2}$이면 $\bar{m}(\beta, h') < \bar{m}\bigl(\beta, \frac{h}{2}\bigr)$이므로 극한에서
$$
\begin{aligned}
m_0(\beta) &\le \bar{m}\bigl(\beta, \tfrac{h}{2}\bigr) \\
&< \bar{m}(\beta, h) = m
\end{aligned}
$$
이다.

거꾸로 $m > m_0(\beta)$라 하자. 같은 극한에서 $\bar{m}(\beta, h_1) < m$인 $h_1 > 0$이 있다. $h_2 = \operatorname{artanh} m > 0$으로 두면 $\bar{m}(\beta, h_2) \ge 0$이고 $\tanh$가 순증가이므로
$$
\begin{aligned}
\bar{m}(\beta, h_2) &= \tanh\bigl(\beta\,\bar{m}(\beta, h_2) + h_2\bigr) \\
&\ge \tanh h_2 = m
\end{aligned}
$$
이다. $\bar{m}(\beta, \cdot)$는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $\bar{m}(\beta, h) = m$인 $h > 0$이 있다.
:::

:::exercise[외부장에 대한 반응의 크기]
$\beta \ge 0$을 고정하고 $\bar{m}(h) = \bar{m}(\beta, h)$로 쓴다($h > 0$).

1. $\bar{m}$이 $(0, \infty)$에서 미분가능하고
   $$
   \bar{m}'(h) = \frac{1 - \bar{m}(h)^2}{1 - \beta\bigl(1 - \bar{m}(h)^2\bigr)}
   $$
   이며 분모가 양수임을 증명하라. 앞 문제의 (3)을 써도 된다.
2. $h$가 $0$으로 오른쪽에서 갈 때 $\bar{m}'(h)$가 어떻게 되는지 $\beta < 1$, $\beta = 1$, $\beta > 1$로 나누어 답하라.
:::

:::solution
**(1)** $m_0 = m_0(\beta)$라 하고 $0 \le m < 1$에서 $u(m) = \operatorname{artanh} m - \beta m$으로 둔다. 앞 문제의 (3)에 의해 $h > 0$과 $m_0 < m < 1$에 대하여 $\bar{m}(h) = m$인 것은 정확히 $u(m) = h$일 때이고, $u$는 $(m_0, 1)$을 $(0, \infty)$로 보내는 전단사이며 $\bar{m}$이 그 역함수이다. [[mean-field-equation|평균장 방정식]]의 (5)에 의해 $\bar{m}$은 순증가이므로 $u$도 $(m_0, 1)$에서 순증가이다.

[[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (4)에 의해
$$
u'(m) = \frac{1}{1 - m^2} - \beta
$$
이고, 이것은 $0 \le m < 1$에서 순증가이다. $u$가 $(m_0, 1)$에서 순증가이므로 거기서 $u' \ge 0$이다. $m_0 < m < 1$이면 $m_0 < m' < m$인 $m'$을 잡아 $u'(m) > u'(m') \ge 0$을 얻는다. 따라서 [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $\bar{m}$은 미분가능하고, $m = \bar{m}(h)$로 쓰면
$$
\begin{aligned}
\bar{m}'(h) &= \frac{1}{u'(m)} \\
&= \frac{1 - m^2}{1 - \beta(1 - m^2)}
\end{aligned}
$$
이다. $1 - m^2 > 0$이고 $u'(m) > 0$이므로 분모 $(1 - m^2)\,u'(m)$은 양수이다.

**(2)** 평균장 방정식의 (5)에 의해 $h$가 $0$으로 오른쪽에서 가면 $\bar{m}(h)$는 $m_0$으로 수렴한다.

$\beta < 1$이면 $m_0 = 0$이므로 $\bar{m}'(h)$는 $\frac{1}{1 - \beta}$로 수렴한다.

$\beta = 1$이면 $m_0 = 0$이고 $\bar{m}'(h) = \frac{1 - \bar{m}(h)^2}{\bar{m}(h)^2}$이다. 분자는 $1$로, 분모는 양수이면서 $0$으로 가므로 $\bar{m}'(h)$는 $\infty$로 발산한다.

$\beta > 1$이면 $0 < m_0 < 1$이다. $u(0) = 0$이고, $m_0$이 $h = 0$에서의 해이므로 $u(m_0) = 0$이다. [[rolle-theorem|롤의 정리]]에 의해 $u'(c) = 0$인 $0 < c < m_0$이 있고, $u'$이 순증가이므로 $u'(m_0) > 0$이다. 따라서 $\bar{m}'(h)$는 양의 실수
$$
\frac{1}{u'(m_0)} = \frac{1 - m_0^2}{1 - \beta(1 - m_0^2)}
$$
로 수렴한다. 작은 외부장에 대한 반응이 한없이 커지는 역온도는 $1$뿐이다.
:::

:::exercise[두 스핀은 서로 얼마나 매여 있는가]
$n \ge 2$이고 퀴리–바이스 모형의 분포 $\mu^{\mathrm{cw}}_{n;\beta,h}$에서
$$
\kappa_n = \langle \sigma_1\sigma_2 \rangle_n - \langle \sigma_1 \rangle_n \langle \sigma_2 \rangle_n
$$
으로 둔다.

1. $\langle \sigma_1\sigma_2 \rangle_n$을 $\langle (M/n)^2 \rangle_n$과 $n$으로 나타내라.
2. $n$이 $\infty$로 갈 때 $\kappa_n$의 극한을 구하라. $h = 0$이고 $\beta > 1$인 경우와 그 밖의 경우로 나눈다.
3. $\beta = \frac{3}{4}\ln 5$, $h = 0$일 때 $\sigma_1 = \sigma_2$일 확률의 극한을 구하라.
:::

:::solution
**(1)** 가중치는 $M$만으로 정해지므로 스핀의 자리를 바꾸어도 분포가 그대로이다. 따라서 $i \ne j$이면 $\langle \sigma_i\sigma_j \rangle_n = \langle \sigma_1\sigma_2 \rangle_n$이고, [[curie-weiss-model|퀴리–바이스 모형]]의 (1)에 의해
$$
\langle M^2 \rangle_n = n + n(n - 1)\langle \sigma_1\sigma_2 \rangle_n
$$
이다. 그러므로
$$
\begin{aligned}
&\langle \sigma_1\sigma_2 \rangle_n \\
&\quad = \frac{n}{n - 1}\bigl\langle (M/n)^2 \bigr\rangle_n - \frac{1}{n - 1}
\end{aligned}
$$
이다.

**(2)** (1)에 의해 $\langle \sigma_1\sigma_2 \rangle_n$과 $\langle (M/n)^2 \rangle_n$은 극한이 같다. 또 자리의 대칭에 의해 $\langle \sigma_1 \rangle_n = \langle \sigma_2 \rangle_n = \langle M/n \rangle_n$이다.

$h \ne 0$이거나 $\beta \le 1$이라 하고 $\mathcal{M}(\beta, h)$의 하나뿐인 원소를 $m$이라 하자. [[curie-weiss-concentration|평균 스핀의 집중]]의 (2)를 $f(s) = s^2$과 $f(s) = s$에 쓰면 두 극한은 $m^2$과 $m$이다. 따라서 $\kappa_n$은 $m^2 - m^2 = 0$으로 수렴한다.

$h = 0$이고 $\beta > 1$이면 그 항목의 (3)에 의해 $\langle (M/n)^2 \rangle_n$은 $m_0(\beta)^2$으로 수렴하고, 퀴리–바이스 모형의 (3)에 의해 $\langle M/n \rangle_n = 0$이다. 따라서 $\kappa_n$은 $m_0(\beta)^2 > 0$으로 수렴한다. 두 스핀 사이의 상호작용 $\frac{\beta}{n}$은 $0$으로 가는데도 상관은 남는다.

**(3)** $x = \frac{1}{2}\ln 5$이면 $\tanh x = \frac{5 - 1}{5 + 1} = \frac{2}{3}$이고 $\beta \cdot \frac{2}{3} = \frac{1}{2}\ln 5 = x$이다. 곧 $\frac{2}{3}$은 $m = \tanh(\beta m)$의 양의 해이고, [[mean-field-equation|평균장 방정식]]의 (1)에 의해 $\beta > 1$이며 $m_0(\beta) = \frac{2}{3}$이다. $\sigma_1 = \sigma_2$일 확률은 $\frac{1}{2}\bigl(1 + \langle \sigma_1\sigma_2 \rangle_n\bigr)$이므로 극한은 $\frac{1}{2}\bigl(1 + \frac{4}{9}\bigr) = \frac{13}{18}$이다.
:::

:::exercise[압력을 역온도로 미분하기]
$\psi(\beta) = \psi^{\mathrm{cw}}(\beta, 0)$으로 쓴다($\beta \ge 0$).

1. $0 \le \beta < \beta'$이면
   $$
   \begin{aligned}
   \frac{m_0(\beta)^2}{2} &\le \frac{\psi(\beta') - \psi(\beta)}{\beta' - \beta} \\
   &\le \frac{m_0(\beta')^2}{2}
   \end{aligned}
   $$
   임을 증명하라.
2. $m_0$이 $[0, \infty)$에서 연속임을 보이고, $\beta > 0$이면 $\psi'(\beta) = \frac{1}{2}m_0(\beta)^2$임을 증명하라.
3. $\psi'$은 $1$에서 연속이지만 미분가능하지 않음을 보여라.
:::

:::solution
**(1)** [[curie-weiss-free-energy|퀴리–바이스 모형의 압력]]의 (3)에 의해 $\psi(\beta)$는 $I_{\beta,0}(s) = \frac{\beta s^2}{2} + \eta(s)$의 $[-1, 1]$에서의 최댓값이고, [[mean-field-equation|평균장 방정식]]의 (3)에 의해 $s = m_0(\beta)$에서 이 값을 갖는다. 모든 $s \in [-1, 1]$에서
$$
\begin{aligned}
&I_{\beta',0}(s) \\
&\quad = I_{\beta,0}(s) + (\beta' - \beta)\frac{s^2}{2}
\end{aligned}
$$
이다. $s = m_0(\beta)$를 넣으면 왼쪽은 $\psi(\beta')$ 이하이고 오른쪽의 첫 항은 $\psi(\beta)$이므로
$$
\psi(\beta') \ge \psi(\beta) + (\beta' - \beta)\frac{m_0(\beta)^2}{2}
$$
이다. $s = m_0(\beta')$을 넣으면 왼쪽은 $\psi(\beta')$이고 오른쪽의 첫 항은 $\psi(\beta)$ 이하이므로
$$
\psi(\beta') \le \psi(\beta) + (\beta' - \beta)\frac{m_0(\beta')^2}{2}
$$
이다. $\beta' - \beta > 0$으로 나누면 된다.

**(2)** $0 \le \beta \le 1$에서 $m_0(\beta) = 0$이고, 평균장 방정식의 (4)에 의해 $\beta$가 $1$로 오른쪽에서 갈 때 $m_0(\beta)$는 $0$으로 수렴한다. 따라서 $m_0$은 $[0, 1]$의 모든 점에서 연속이다.

$\beta > 1$인 곳을 보자. $0 < m < 1$이고 $g(m) = \frac{\operatorname{artanh} m}{m}$이라 하면 $m = \tanh(g(m)\,m)$이므로 $m$은 $\beta = g(m)$일 때의 평균장 방정식의 양의 해이다. 평균장 방정식의 (1)에 의해 $g(m) > 1$이고 $m_0(g(m)) = m$이다. 또 $\beta > 1$이면 $g(m_0(\beta)) = \beta$이다. 곧 $m_0 : (1, \infty) \to (0, 1)$은 전단사이고 $g$가 그 역함수이다. $m_0$이 순증가이므로 $g$도 순증가이고, $g$는 구간 $(0, 1)$에서 정의되어 있으므로 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (3)에 의해 $g$의 역함수 $m_0$은 $(1, \infty)$에서 연속이다.

$\beta_0 > 0$이라 하자. (1)에 의해 $\beta_0$과 $\beta_0$이 아닌 $\beta \ge 0$ 사이의 차분몫은 $\frac{1}{2}m_0(\beta_0)^2$과 $\frac{1}{2}m_0(\beta)^2$ 사이에 있다. $\beta$가 $\beta_0$으로 가면 뒤의 수는 $\frac{1}{2}m_0(\beta_0)^2$으로 수렴하므로 $\psi'(\beta_0) = \frac{1}{2}m_0(\beta_0)^2$이다.

**(3)** $\psi' = \frac{1}{2}m_0^2$은 (2)에 의해 연속이고 $\psi'(1) = 0$이다. $0 < \beta < 1$이면 차분몫 $\frac{\psi'(\beta) - \psi'(1)}{\beta - 1}$은 $0$이다. $\beta > 1$이면 차분몫은
$$
\frac{m_0(\beta)^2}{2(\beta - 1)} = \frac{3}{2}\Bigl(\frac{m_0(\beta)}{\sqrt{3(\beta - 1)}}\Bigr)^2
$$
이고, 평균장 방정식의 (4)에 의해 $\beta$가 $1$로 오른쪽에서 가면 $\frac{3}{2}$으로 수렴한다. 왼쪽과 오른쪽의 극한이 $0$과 $\frac{3}{2}$으로 다르므로 $\psi'$은 $1$에서 미분가능하지 않다. 외부장이 $0$일 때 역온도의 함수로서의 압력은 꺾이지 않고, 그 도함수가 꺾인다.
:::

:::exercise[완전그래프 K₄의 분배함수의 근]
$G$는 꼭짓점이 넷인 완전그래프이고 모든 변에서 $t_e = t$이며 $0 < t \le 1$이다.

1. $p_{G;t}(u) = 1 + 4t^3u + 6t^4u^2 + 4t^3u^3 + u^4$임을 보여라.
2. $u \ne 0$이고 $w = u + \frac{1}{u}$이라 하자. $p_{G;t}(u) = 0$인 것은 정확히
   $$
   \begin{aligned}
   w &= -2t^3 \\
   &\quad \pm (1 - t^2)\sqrt{2(1 + 2t^2)}
   \end{aligned}
   $$
   일 때임을 보여라. 리–양 원 정리를 써서 근의 실수부를 구하라.
3. $t = \frac{1}{2}$일 때 네 근의 실수부를 구하라. 또 $t$가 무엇이든 모든 근의 실수부가 $\frac{1}{\sqrt{2}}$보다 작음을 보여라.
:::

:::solution
**(1)** $|A| = k$이면 $A$의 점과 $A$ 밖의 점을 잇는 변은 $k(4 - k)$개이므로 $|\delta(A)|$는 $k = 0, 1, 2, 3, 4$에서 $0, 3, 4, 3, 0$이다. $|A| = k$인 $A$의 개수 $1, 4, 6, 4, 1$을 곱하면 구하는 식이다.

**(2)** $u^2 + \frac{1}{u^2} = w^2 - 2$이므로
$$
\begin{aligned}
&\frac{p_{G;t}(u)}{u^2} \\
&\quad = u^2 + \frac{1}{u^2} + 4t^3\Bigl(u + \frac{1}{u}\Bigr) + 6t^4 \\
&\quad = w^2 + 4t^3w + 6t^4 - 2 \\
&\quad = (w + 2t^3)^2 - (4t^6 - 6t^4 + 2)
\end{aligned}
$$
이다. $(1 - t^2)^2(1 + 2t^2) = 1 - 3t^4 + 2t^6$이므로 괄호 안의 수는 $2(1 - t^2)^2(1 + 2t^2) \ge 0$이다. 따라서 $p_{G;t}(u) = 0$인 것은 정확히 $w$가 진술의 두 수 가운데 하나일 때이다.

$0 < t \le 1$이므로 [[lee-yang-circle-theorem|리–양 원 정리]]의 (3)에 의해 근 $u$의 절댓값은 $1$이다. $\frac{1}{u}$은 $u$의 켤레복소수이므로 $w = 2\operatorname{Re} u$이다. 따라서 근의 실수부는
$$
-t^3 \pm \frac{1}{2}(1 - t^2)\sqrt{2(1 + 2t^2)}
$$
이다.

**(3)** $t = \frac{1}{2}$이면 $\sqrt{2(1 + 2t^2)} = \sqrt{3}$이고 $1 - t^2 = \frac{3}{4}$이므로 실수부는
$$
\frac{-1 \pm 3\sqrt{3}}{8}
$$
이다. 약 $0.525$와 $-0.775$이다. 실수부마다 켤레인 두 근이 있어 근은 모두 넷이다.

일반적으로 $0 < t \le 1$이면 $2t^6 \le 2t^4 < 3t^4$이므로
$$
\begin{aligned}
&\bigl((1 - t^2)\sqrt{1 + 2t^2}\bigr)^2 \\
&\quad = 1 - 3t^4 + 2t^6 < 1
\end{aligned}
$$
이다. 따라서 실수부는 많아야 $-t^3 + \frac{\sqrt{2}}{2}$이고 이것은 $\frac{1}{\sqrt{2}}$보다 작다. 상호작용이 아무리 커도 이 작은 그래프의 근은 양의 실수축에서 멀리 있다.
:::

:::exercise[근으로 적은 자화와 그 상계]
$G = (V, E)$는 그래프이고 $n = |V|$이며 모든 변에서 $J_e \ge 0$이다. 모든 꼭짓점의 외부장이 $h$인 이징 모형의 기댓값을 $\langle \cdot \rangle_h$로 쓰고 $S = \sum_{x \in V} \sigma_x$로 둔다.

1. $-1 \le c_j < 1$인 실수 $c_1, \dots, c_n$이 있어 모든 $h > 0$에서
   $$
   \langle S \rangle_h = \sum_{j=1}^{n} \frac{\sinh 2h}{\cosh 2h - c_j}
   $$
   임을 증명하라.
2. $h > 0$이면
   $$
   \langle S \rangle_h \le \frac{\sinh 2h}{2}\,\langle S^2 \rangle_0
   $$
   임을 증명하라.
3. $G$가 꼭짓점이 $n$개인 경로 그래프이고 모든 상호작용이 $\beta \ge 0$이면, $h > 0$일 때 스핀마다의 자화 $\frac{1}{n}\langle S \rangle_h$가 $\frac{1}{2}\exp(2\beta)\sinh 2h$ 이하임을 보여라.
:::

:::solution
**(1)** $t_e = \exp(-2J_e)$이고 $x = \exp(-2h)$라 하자. $0 < x < 1$이고, [[lee-yang-circle-theorem|리–양 원 정리]]의 (4)에 의해 분배함수의 로그는
$$
\sum_{e \in E} J_e + nh + \ln p(x)
$$
이다. 여기서 $p = p_{G;t}$이고 $t_e > 0$이므로 $x > 0$이면 $p(x) > 0$이다. 그 항목의 (3)의 근을 $\zeta_1, \dots, \zeta_n$이라 하고 $c_j = \operatorname{Re}\zeta_j$로 두면 $|\zeta_j| = 1$이므로 $-1 \le c_j \le 1$이고, 실수 $x$에서 $|x - \zeta_j|^2 = x^2 - 2c_jx + 1$이다. $c_j = 1$이면 $\zeta_j = 1$인데 $p(1) > 0$이므로 그럴 수 없다. 곧 $c_j < 1$이다. $p(x)^2 = |p(x)|^2$에 로그를 취하면
$$
2\ln p(x) = \sum_{j=1}^{n} \ln(x^2 - 2c_jx + 1)
$$
이다.

[[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (8)에 의해 $\langle S \rangle_h$는 분배함수의 로그를 $h$로 미분한 것이다. $x = \exp(-2h)$의 $h$에 대한 도함수는 $-2x$이므로
$$
\begin{aligned}
\langle S \rangle_h &= n - 2x\,\frac{p'(x)}{p(x)} \\
&= \sum_{j=1}^{n} \Bigl(1 - \frac{2x(x - c_j)}{x^2 - 2c_jx + 1}\Bigr) \\
&= \sum_{j=1}^{n} \frac{1 - x^2}{1 - 2c_jx + x^2}
\end{aligned}
$$
이다. 분자와 분모를 $2x$로 나누면 $\frac{1 - x^2}{2x} = \sinh 2h$, $\frac{1 + x^2}{2x} = \cosh 2h$이므로 구하는 식이다.

**(2)** $\cosh 2h \ge 1 > c_j$이므로 (1)의 각 항은 $\frac{\sinh 2h}{1 - c_j}$ 이하이다. 따라서
$$
\langle S \rangle_h \le \sinh 2h \sum_{j=1}^{n} \frac{1}{1 - c_j}
$$
이다. 오른쪽의 합을 구하자. 유한 그래프 위의 이징 모형의 (8)에 의해 $\langle S \rangle_h$는 $h$의 미분가능한 함수이고 $0$에서의 미분계수는 $\langle S^2 \rangle_0 - \langle S \rangle_0^2$이며, 그 (1)에 의해 $\langle S \rangle_0 = 0$이다. 그러므로 $h$가 $0$으로 오른쪽에서 갈 때 $\frac{\langle S \rangle_h}{h}$는 $\langle S^2 \rangle_0$으로 수렴한다. 한편 (1)의 식에서 $\frac{\sinh 2h}{h}$는 $2$로, $\cosh 2h$는 $1$로 수렴하므로 같은 극한은 $2\sum_j \frac{1}{1 - c_j}$이다. 따라서 $\sum_j \frac{1}{1 - c_j} = \frac{1}{2}\langle S^2 \rangle_0$이다.

**(3)** $t = \tanh\beta$라 하면 $0 \le t < 1$이다. $n \ge 2$이면 [[ising-chain-correlations|1차원 이징 모형의 상관]]의 (3)에 의해
$$
\begin{aligned}
\langle S^2 \rangle_0 &= \sum_{i=1}^{n} \sum_{j=1}^{n} t^{|i - j|} \\
&\le n\Bigl(1 + 2\sum_{k=1}^{\infty} t^k\Bigr) \\
&= n\,\frac{1 + t}{1 - t}
\end{aligned}
$$
이다. $n = 1$이면 $\langle S^2 \rangle_0 = 1$이고 부등식은 그대로 성립한다. $1 + t = \frac{\exp(\beta)}{\cosh\beta}$, $1 - t = \frac{\exp(-\beta)}{\cosh\beta}$이므로 $\frac{1 + t}{1 - t} = \exp(2\beta)$이다. (2)에 넣고 $n$으로 나누면 구하는 부등식이다. 이 상계는 $n$과 관계없고 $h$가 $0$으로 갈 때 $0$으로 간다.
:::
