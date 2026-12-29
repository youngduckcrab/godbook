---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[길이가 다른 세 칸으로 적은 2배 사상]
$([0, 1), \mathcal{I}, \lambda)$에서 $[0, \tfrac{1}{4})$, $[\tfrac{1}{4}, \tfrac{1}{2})$, $[\tfrac{1}{2}, 1)$에서의 값이 차례로 $1$, $2$, $3$인 유한 분할을 $\xi$라 하자. $n$은 자연수이다.

1. $\operatorname{H}(\xi)$를 구하여라.
2. $\operatorname{H}(\xi_{T_2,n}) = \bigl(n + \tfrac{1}{2}\bigr) \ln 2$임을 보이고 $\operatorname{ent}(T_2, \xi)$를 구하여라.
3. $\xi$가 $T_2$의 생성 분할임을 보여라.
:::

:::solution
**1.** $\operatorname{H}(\xi) = 2 \cdot \tfrac{1}{4} \ln 4 + \tfrac{1}{2} \ln 2 = \tfrac{3}{2} \ln 2$이다.

**2.** $x$의 $i$번째 $2$진 숫자를 $d_i$라 하자. $\xi(x)$는 $d_1 = 1$이면 $3$이고, $d_1 d_2 = 00$이면 $1$, $d_1 d_2 = 01$이면 $2$이다. $T_2$는 첫 숫자를 지우므로 길이 $n$인 이름은 $d_1, \dots, d_n$을 정하고, $d_n = 0$이면 $d_{n+1}$까지 정한다. $d_n = 1$이면 $d_{n+1}$은 이름에 나타나지 않는다. 거꾸로 이 숫자들이 이름을 정한다.

따라서 공집합이 아닌 조각은 $d_n = 1$인 것이 $2^{n-1}$개이고 그 길이는 $2^{-n}$이며, $d_n = 0$인 것이 $2^n$개이고 그 길이는 $2^{-n-1}$이다. 두 종류의 길이의 합은 각각 $\tfrac{1}{2}$이므로
$$
\begin{aligned}
\operatorname{H}(\xi_{T_2,n}) &= \tfrac{1}{2} \cdot n \ln 2 + \tfrac{1}{2} (n + 1) \ln 2 \\
&= \bigl(n + \tfrac{1}{2}\bigr) \ln 2
\end{aligned}
$$
이다. $n = 1$이면 1의 값과 같다. $n$으로 나누어 극한을 잡으면 $\operatorname{ent}(T_2, \xi) = \ln 2$이다.

**3.** 첫 숫자 분할 $\delta_2$는 $\xi$의 값이 $1$이나 $2$이면 $1$, $3$이면 $2$인 함수이다. 곧 $\delta_2 = \alpha \circ \xi$인 함수 $\alpha$가 있고, 글자마다 $\alpha$를 쓰는 함수를 $\beta$라 하면 $(\delta_2)_{T_2,n} = \beta \circ \xi_{T_2,n}$이다. $\zeta$가 유한 분할이고 $\varepsilon$이 양의 실수라 하자. [[entropy-of-rotations-and-multiplication|회전과 b배 사상의 엔트로피]]의 (3)의 (ii)에 의해 $\delta_2$는 $T_2$의 생성 분할이므로 $\operatorname{H}(\zeta \mid (\delta_2)_{T_2,n}) < \varepsilon$인 $n$이 있다. [[entropy-of-a-partition|유한 분할의 엔트로피]]의 (4)의 (ii)에 의해
$$
\operatorname{H}(\zeta \mid \xi_{T_2,n}) \le \operatorname{H}(\zeta \mid (\delta_2)_{T_2,n}) < \varepsilon
$$
이다. 따라서 $\xi$는 생성 분할이다. 이때 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피와 생성 분할]]의 (2)의 (ii)가 주는 $\operatorname{ent}(T_2) = \operatorname{ent}(T_2, \xi) = \ln 2$는 회전과 b배 사상의 엔트로피의 (3)의 (iii)과 맞는다.
:::

:::exercise[같은 분할로 반복을 적기]
$T$는 집합대수 확률공간 $(X, \mathcal{A}, \mu)$의 보측변환이고 $\xi$는 유한 분할, $m$은 자연수이다.

1. 다음 부등식을 보여라.
   $$
   \begin{aligned}
   \operatorname{ent}(T, \xi) &\le \operatorname{ent}(T^m, \xi) \\
   &\le m \operatorname{ent}(T, \xi)
   \end{aligned}
   $$
2. $T = T_2$, $m = 2$일 때 왼쪽에서 등호가 성립하고 오른쪽에서 성립하지 않는 $\xi$와, 오른쪽에서 등호가 성립하고 왼쪽에서 성립하지 않는 $\xi$를 하나씩 찾아라.
:::

:::solution
**1.** *오른쪽.* $\xi$는 이름 $\xi_{T,m}$의 첫 항이므로 $\xi_{T,m}$에 함수를 합성한 것이다. [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]]의 (4)의 (ii)를 $T^m$에 쓰고 그 (6)을 쓰면
$$
\begin{aligned}
\operatorname{ent}(T^m, \xi) &\le \operatorname{ent}(T^m, \xi_{T,m}) \\
&= m \operatorname{ent}(T, \xi)
\end{aligned}
$$
이다.

*왼쪽.* $n$이 자연수라 하자. 길이 $mn$인 이름 $\xi_{T,mn}(x)$의 항은 $0 \le i < m$, $0 \le k < n$에 대한 $\xi(T^{mk + i}(x))$이다. $i$를 고정하면 이 항들은 $T^i(x)$의 $T^m$에 의한 길이 $n$인 이름 $\xi_{T^m,n}(T^i(x))$를 이룬다. 그러므로 [[entropy-of-a-partition|유한 분할의 엔트로피]]의 (4)의 (ii), (5)의 (ii), (6)에 의해
$$
\begin{aligned}
\operatorname{H}(\xi_{T,mn}) &\le \sum_{i=0}^{m-1} \operatorname{H}(\xi_{T^m,n} \circ T^i) \\
&= m \operatorname{H}(\xi_{T^m,n})
\end{aligned}
$$
이다. $mn$으로 나누고 $n$이 커질 때의 극한을 잡으면 왼쪽 부등식이 나온다.

**2.** $T_2^2 = T_4$이다. [[entropy-of-rotations-and-multiplication|회전과 b배 사상의 엔트로피]]의 (3)의 (i)에 의해 $\operatorname{ent}(T_2, \delta_2) = \ln 2$이고 $\operatorname{ent}(T_4, \delta_4) = \ln 4 = 2 \ln 2$이다.

*$\xi = \delta_2$.* 분할에 관한 변환의 엔트로피의 (2)의 (ii)에 의해 $\operatorname{ent}(T_4, \delta_2) \le \operatorname{H}(\delta_2) = \ln 2$이고, 1에 의해 $\operatorname{ent}(T_4, \delta_2) \ge \ln 2$이다. 따라서 $\operatorname{ent}(T_2^2, \xi) = \operatorname{ent}(T_2, \xi) = \ln 2$이고 $2 \operatorname{ent}(T_2, \xi)$보다 작다.

*$\xi = \delta_4$.* $\delta_4$는 처음 두 $2$진 숫자를 적은 것이므로 $(\delta_2)_{T_2,2}$에 단사인 함수를 합성한 것이다. 분할에 관한 변환의 엔트로피의 (4)의 (ii)와 (5)의 (i)에 의해 $\operatorname{ent}(T_2, \delta_4) = \operatorname{ent}(T_2, \delta_2) = \ln 2$이다. 따라서 $\operatorname{ent}(T_2^2, \xi) = 2 \ln 2 = 2 \operatorname{ent}(T_2, \xi)$이고 $\operatorname{ent}(T_2, \xi)$보다 크다.
:::

:::exercise[2가 잇달아 나오지 않는 시프트의 가장 큰 엔트로피]
$S = \{1, 2\}$이고 $\varphi = \dfrac{1 + \sqrt{5}}{2}$이다. $0 \le a \le 1$인 실수 $a$에 대하여
$$
\begin{gathered}
P = \begin{pmatrix} 1 - a & a \\ 1 & 0 \end{pmatrix}, \\
w = \begin{pmatrix} \dfrac{1}{1 + a} & \dfrac{a}{1 + a} \end{pmatrix}
\end{gathered}
$$
라 하자.

1. $wP = w$임을 확인하고, $\mu_{w,P}$에 관한 $\operatorname{shift}$의 엔트로피가 $\dfrac{\operatorname{h}(a)}{1 + a}$임을 보여라.
2. 1의 엔트로피의 최댓값이 $\ln \varphi$이고 $a = \dfrac{3 - \sqrt{5}}{2}$에서 이 값이 됨을 보여라.
3. $p$가 $S$ 위의 정상인 일관된 함수이고 $p(22) = 0$이면, $p$가 정하는 확률에 관한 $\operatorname{shift}$의 엔트로피가 $\ln \varphi$ 이하임을 보여라.
:::

:::solution
**1.** $wP$의 첫째 성분은 $\dfrac{1 - a}{1 + a} + \dfrac{a}{1 + a} = \dfrac{1}{1 + a}$, 둘째 성분은 $\dfrac{a}{1 + a}$이다. $P$의 두 행의 엔트로피는 $\operatorname{h}(a)$와 $0$이므로, [[entropy-of-shifts|시프트의 엔트로피]]의 (3)의 (i)에 의해 엔트로피는 $\dfrac{1}{1 + a} \operatorname{h}(a)$이다.

**2.** $e(a) = \dfrac{\operatorname{h}(a)}{1 + a}$로 두면 $e(0) = e(1) = 0$이다. $0 < a < 1$이면 [[binary-entropy-function|이진 엔트로피 함수]]의 (4)에 의해 $\operatorname{h}'(a) = \ln(1 - a) - \ln a$이고
$$
\begin{aligned}
&(1 + a)^2 e'(a) \\
&\ = (1 + a)\bigl(\ln(1 - a) - \ln a\bigr) - \operatorname{h}(a) \\
&\ = 2 \ln(1 - a) - \ln a
\end{aligned}
$$
이다. 이 수가 $0$ 이상인 것은 $(1 - a)^2 \ge a$, 곧 $a^2 - 3a + 1 \ge 0$인 것과 같고, $0 < a < 1$에서는 $a \le a_0 = \dfrac{3 - \sqrt{5}}{2}$인 것과 같다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $e$는 $(0, a_0]$에서 단조증가하고 $[a_0, 1)$에서 단조감소하므로 $(0, 1)$에서 가장 큰 값은 $e(a_0)$이다.

$1 - a_0 = \dfrac{\sqrt{5} - 1}{2} = \dfrac{1}{\varphi}$이고 $a_0 = (1 - a_0)^2 = \dfrac{1}{\varphi^2}$이다. 따라서
$$
\begin{aligned}
\operatorname{h}(a_0) &= a_0 \cdot 2 \ln \varphi + (1 - a_0) \ln \varphi \\
&= (1 + a_0) \ln \varphi
\end{aligned}
$$
이고 $e(a_0) = \ln \varphi$이다. $\ln \varphi > 0$이므로 이것은 $e(0)$, $e(1)$보다도 크고, $0 \le a \le 1$에서의 최댓값이다. 약 $0.4812$이다.

**3.** 길이 $n$인 낱말 가운데 $22$가 들어 있지 않은 것 전체의 집합을 $V_n$, 그 개수를 $W_n$이라 하자. $W_1 = 2$, $W_2 = 3$이다. $V_{n+2}$의 낱말은 $1$로 시작하고 그 뒤가 $V_{n+1}$의 낱말이거나, $21$로 시작하고 그 뒤가 $V_n$의 낱말이다. 그러므로 $W_{n+2} = W_{n+1} + W_n$이다. $\varphi^2 = \varphi + 1$이므로 $W_1 = 2 \le \varphi^2$, $W_2 = 3 \le 2\varphi + 1 = \varphi^3$이고, $W_n \le \varphi^{n+1}$, $W_{n+1} \le \varphi^{n+2}$이면
$$
W_{n+2} \le \varphi^{n+1}(1 + \varphi) = \varphi^{n+3}
$$
이다. 따라서 모든 자연수 $n$에서 $W_n \le \varphi^{n+1}$이다.

$22$가 들어 있는 낱말 $v\,22\,v'$에서는, $p$가 일관되고 정상이므로 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (2)에 의해 $p(v\,22\,v') \le p(v\,22) \le p(22) = 0$이다. 그래서 길이 $n$인 낱말의 분포는 $V_n$ 밖에서 $0$이고, $\sum_{u \in S^n} \operatorname{nlog}(p(u))$는 $V_n$ 위의 분포의 엔트로피이다. [[bounds-of-entropy|엔트로피의 범위]]의 (2)에 의해 이 수는 $\ln W_n$ 이하이다. 시프트의 엔트로피의 (1)의 (iii)에 의해 모든 $n$에서
$$
\begin{aligned}
\operatorname{ent}(\operatorname{shift}) &\le \frac{\ln W_n}{n} \\
&\le \frac{n + 1}{n} \ln \varphi
\end{aligned}
$$
이다. $n$이 커질 때의 극한을 잡으면 $\operatorname{ent}(\operatorname{shift}) \le \ln \varphi$이다. 2에 의해 이 상계에는 마르코프 확률로 닿는다.
:::

:::exercise[더하기에서 유계만큼 어긋나는 수열]
$c$는 $0$ 이상인 실수이고, 실수열 $(a_n)$은 모든 자연수 $m$, $n$에서
$$
|a_{m+n} - a_m - a_n| \le c
$$
를 만족한다.

1. 모든 자연수 $n$에서 $|a_n - nL| \le c$인 실수 $L$이 정확히 하나 있음을 보여라.
2. $\theta$가 무리수이고 $a_n = \lfloor n\theta \rfloor$이면 $c = 1$에서 가정이 성립함을 보여라. 또 이때 $L$을 구하고, 1의 부등식에서 $c = 1$을 더 작은 수로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** $b_n = a_n + c$로 두면
$$
\begin{aligned}
b_{m+n} &\le a_m + a_n + 2c \\
&= b_m + b_n
\end{aligned}
$$
이므로 $(b_n)$은 준가법이다. $a_{n+1} \ge a_n + a_1 - c$에서 $a_n \ge n a_1 - (n-1)c$이므로 $\dfrac{b_n}{n} \ge a_1 - c$이고, $\dfrac{b_n}{n}$들은 아래로 유계이다. [[fekete-lemma|페케테의 보조정리]]의 (2)에 의해 $\dfrac{b_n}{n}$은 어떤 실수 $L$로 수렴하고 모든 $n$에서 $nL \le b_n = a_n + c$이다.

$d_n = a_n - c$로 두면 $d_{m+n} \ge a_m + a_n - 2c = d_m + d_n$이므로 $(d_n)$은 초가법이다. $\dfrac{d_n}{n} = \dfrac{b_n}{n} - \dfrac{2c}{n}$도 $L$로 수렴하므로 위로 유계이고, 페케테의 보조정리의 (4)에 의해 $L$은 $\dfrac{d_n}{n}$들의 상한이다. 따라서 모든 $n$에서 $a_n - c \le nL$이다. 두 부등식을 합치면 $|a_n - nL| \le c$이다.

실수 $L'$도 모든 $n$에서 $|a_n - nL'| \le c$를 만족하면 $n|L - L'| \le 2c$이고, 모든 $n$에서 $|L - L'| \le \dfrac{2c}{n}$이므로 $L' = L$이다. $c = 0$이면 $a_n = nL$이다.

**2.** $r_n = n\theta - \lfloor n\theta \rfloor$로 두면 $0 \le r_n < 1$이고
$$
a_{m+n} - a_m - a_n = r_m + r_n - r_{m+n}
$$
이다. 왼쪽은 정수이고 오른쪽은 $-1$보다 크고 $2$보다 작으므로 이 수는 $0$이거나 $1$이다. 따라서 $c = 1$에서 가정이 성립한다.

모든 $n$에서 $|a_n - n\theta| = r_n < 1$이므로 $L = \theta$이다. $c' < 1$이라 하자. [[dense-orbits-of-irrational-rotations|무리수 회전의 조밀한 궤도]]의 (3)에서 $\beta = 0$, $y = 1$로 두면 $r_n > c'$인 자연수 $n$이 있다. 이 $n$에서 $|a_n - nL| > c'$이므로 $1$을 $c'$으로 바꿀 수 없다.
:::

:::exercise[동전을 묶어 만든 시프트]
$S = \{1, 2\}$이고 $\mu$는 두 글자의 확률이 $\tfrac{1}{2}$씩인 베르누이 확률, $m$은 자연수이다. $\operatorname{shift}^m$은 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$의 보측변환으로 본다.

1. $2^m$개의 글자가 고르게 나오는 베르누이 시프트가 $\operatorname{shift}^m$의 인자임을 보여라.
2. $\sigma = \bigl(\tfrac{1}{2}, \tfrac{1}{8}, \tfrac{1}{8}, \tfrac{1}{8}, \tfrac{1}{8}\bigr)$의 베르누이 시프트가 $\operatorname{shift}$의 인자가 아님을 보여라.
3. $\sigma$의 베르누이 시프트가 $\operatorname{shift}^3$의 인자임을 보여라. $\operatorname{shift}^2$에 대해서는 엔트로피를 견주어 무엇을 알 수 있는가?
:::

:::solution
**1.** $B = \{1, \dots, 2^m\}$이라 하고 전단사 $g : S^m \to B$ 하나를 잡는다. $x \in S^{\mathbb{N}}$에 대하여 $i$번째 글자가
$$
g(x_{(i-1)m+1} \cdots x_{im})
$$
인 열을 $\psi(x)$라 하자. $\psi(\operatorname{shift}^m(x))$는 $\psi(x)$의 첫 글자를 지운 열이므로 모든 $x$에서 $\psi(\operatorname{shift}^m(x)) = \operatorname{shift}(\psi(x))$이다.

$B$의 글자로 된 길이 $n$인 낱말 $v$에 대하여 $\psi^{-1}([v])$는 길이 $mn$인 낱말 하나의 기둥집합이고, 그 확률은 $2^{-mn}$이다. 이것은 고른 베르누이 확률에서 $[v]$의 확률 $(2^{-m})^n$과 같다. $\mathcal{C}_B$의 원소는 서로소인 유한 개의 $[v]$의 합집합이므로 그 역상은 $\mathcal{C}_S$의 원소이고 확률이 같다. [[factor-map-and-entropy|인자 사상과 엔트로피]]의 (1)의 (iii)에 의해 $\mathcal{C}_S \subseteq \overline{\mathcal{C}_S}$이고 두 확률은 $\mathcal{C}_S$에서 같으므로, $\psi$는 인자 사상의 두 조건을 만족한다.

**2.** $\sigma$의 엔트로피는
$$
\begin{aligned}
\operatorname{H}(\sigma) &= \tfrac{1}{2} \ln 2 + 4 \cdot \tfrac{1}{8} \ln 8 \\
&= \tfrac{1}{2} \ln 2 + \tfrac{3}{2} \ln 2 = 2 \ln 2
\end{aligned}
$$
이다. 이 수는 $\ln 2$보다 크므로 인자 사상과 엔트로피의 (5)의 (i)에 의해 $\sigma$의 베르누이 시프트는 $\operatorname{shift}$의 인자가 아니다.

**3.** 길이 $3$인 낱말 $1ab$ 네 개를 모두 $1$로, 낱말 $211$, $212$, $221$, $222$를 차례로 $2$, $3$, $4$, $5$로 보내는 함수를 $\pi : S^3 \to \{1, \dots, 5\}$라 하자. $\pi$의 값이 $1$인 낱말의 확률의 합은 $\tfrac{4}{8} = \tfrac{1}{2}$이고 나머지 값마다 $\tfrac{1}{8}$이다. $i$번째 글자가 $\pi(x_{3i-2} x_{3i-1} x_{3i})$인 열을 $\psi(x)$라 하면 $\psi \circ \operatorname{shift}^3 = \operatorname{shift} \circ \psi$이다. 길이 $n$인 낱말 $v$에 대하여 $\psi^{-1}([v])$는 길이 $3n$인 낱말 유한 개의 기둥집합의 서로소인 합집합이고, 그 확률은 묶음마다의 확률의 곱인 $\sigma(v_1) \cdots \sigma(v_n)$이다. 1과 같은 까닭으로 $\psi$는 인자 사상이다.

$\operatorname{shift}^2$의 엔트로피는 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피와 생성 분할]]의 (4)의 (i)과 [[entropy-of-shifts|시프트의 엔트로피]]의 (2)의 (i)에 의해 $2 \ln 2$이고 $\operatorname{H}(\sigma)$와 같다. 인자 사상과 엔트로피의 (3)의 (i)은 인자이면 엔트로피가 크지 않다는 것만 말하므로, 이 경우에는 인자인지 아닌지에 대하여 아무것도 알려 주지 않는다.
:::

:::exercise[곱의 엔트로피]
$T$는 집합대수 확률공간 $(X, \mathcal{A}, \mu)$의, $R$는 $(Y, \mathcal{B}, \nu)$의 보측변환이다. $X$의 유한 분할 $\xi : X \to J$와 $Y$의 유한 분할 $\eta : Y \to K$에 대하여, $(x, y)$에서의 값이 $(\xi(x), \eta(y))$인 $X \times Y$의 유한 분할을 $\xi \times \eta$로 쓴다.

1. $\operatorname{ent}(T \times R, \xi \times \eta) = \operatorname{ent}(T, \xi) + \operatorname{ent}(R, \eta)$임을 보여라.
2. $X \times Y$의 모든 유한 분할 $\zeta$에 대하여 $\zeta = \alpha \circ (\xi \times \eta)$인 유한 분할 $\xi$, $\eta$와 함수 $\alpha$가 있음을 보여라.
3. $[0, \infty]$에서 $\operatorname{ent}(T \times R) = \operatorname{ent}(T) + \operatorname{ent}(R)$임을 보여라.
4. $\alpha$가 실수일 때 $T_3$은 $T_2 \times R_\alpha$의 인자가 아님을 보여라.
:::

:::solution
**1.** $\{\xi \times \eta = (j, k)\} = \{\xi = j\} \times \{\eta = k\}$는 직사각형이므로 $\xi \times \eta$는 유한 분할이다. $(T \times R)^i = T^i \times R^i$이므로 $(x, y)$의 길이 $n$인 이름은 $\xi_{T,n}(x)$와 $\eta_{R,n}(y)$의 쌍과 전단사로 이어진다. $X \times Y$ 위의 분할 $\xi'(x, y) = \xi_{T,n}(x)$와 $\eta'(x, y) = \eta_{R,n}(y)$를 생각한다. $A \times Y$의 확률은 $\mu(A)$이고 $X \times B$의 확률은 $\nu(B)$이므로 [[entropy-of-a-partition|유한 분할의 엔트로피]]의 (6)에 의해 $\operatorname{H}(\xi') = \operatorname{H}(\xi_{T,n})$, $\operatorname{H}(\eta') = \operatorname{H}(\eta_{R,n})$이다.

[[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]]의 (3)의 (i)에 의해 $\{\xi' = u\} \cap \{\eta' = v\}$의 확률은 두 확률의 곱이다. 따라서 유한 분할의 엔트로피의 (4)의 (ii)와 (5)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{H}\bigl((\xi \times \eta)_{T \times R,\,n}\bigr) \\
&\quad = \operatorname{H}(\xi_{T,n}) + \operatorname{H}(\eta_{R,n})
\end{aligned}
$$
이다. $n$으로 나누고 극한을 잡으면 된다.

**2.** $\zeta : X \times Y \to L$이라 하자. $l \in L$마다 $\{\zeta = l\}$은 유한 개의 직사각형의 합집합이다. 이 직사각형들을 모두 모아 $A_i \times B_i$($i \in I$, $I$는 유한집합)라 하고
$$
\begin{aligned}
\xi(x) &= \{i \in I : x \in A_i\}, \\
\eta(y) &= \{i \in I : y \in B_i\}
\end{aligned}
$$
로 둔다. 두 함수의 값은 $I$의 부분집합이고, 두 집합대수 확률공간의 곱의 (1)의 (i)에 의해 그 조각은 $\mathcal{A}$와 $\mathcal{B}$의 원소이다. $(x, y) \in A_i \times B_i$인 것은 $i \in \xi(x) \cap \eta(y)$인 것과 같으므로 $\xi(x)$와 $\eta(y)$를 알면 $\zeta(x, y)$가 정해진다. 곧 $\zeta = \alpha \circ (\xi \times \eta)$인 함수 $\alpha$가 있다($\xi \times \eta$가 갖지 않는 값에서는 $\alpha$의 값을 $L$의 원소 하나로 둔다. $X \times Y$는 공집합이 아니므로 $L$도 그렇다).

**3.** 자연수 $r$, $s$와 유한 분할 $\xi : X \to \{1, \dots, r\}$, $\eta : Y \to \{1, \dots, s\}$에 대한 $\xi \times \eta$ 전체의 집합을 $\mathcal{Q}$라 하자. 분할의 값에 $1$부터 번호를 붙이면 2의 $\xi$, $\eta$를 이런 것으로 잡을 수 있다. 그러면 모든 유한 분할 $\zeta$에 대하여 $\zeta = \alpha \circ (\xi \times \eta)$인 $\xi \times \eta \in \mathcal{Q}$가 있고, 유한 분할의 엔트로피의 (3)의 (iii)에 의해 $\operatorname{H}(\zeta \mid \xi \times \eta) = 0$이다. 길이 $1$인 이름은 분할 자신과 같으므로 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피와 생성 분할]]의 (2)의 (i)의 가정이 $n = 1$에서 성립하고, 1에 의해 $\operatorname{ent}(T \times R)$는 $\operatorname{ent}(T, \xi) + \operatorname{ent}(R, \eta)$ 꼴의 수 전체의 상한이다. $\xi$와 $\eta$는 따로따로 잡을 수 있으므로 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 (6)의 (i)에 의해 이 상한은 $\operatorname{ent}(T) + \operatorname{ent}(R)$이다.

**4.** [[entropy-of-rotations-and-multiplication|회전과 b배 사상의 엔트로피]]의 (2)의 (iii)과 (3)의 (iii), 그리고 3에 의해 $\operatorname{ent}(T_2 \times R_\alpha) = \ln 2 + 0 = \ln 2$이다. $\operatorname{ent}(T_3) = \ln 3$은 이보다 크므로 [[factor-map-and-entropy|인자 사상과 엔트로피]]의 (3)의 (i)에 의해 $T_3$은 $T_2 \times R_\alpha$의 인자가 아니다.
:::
