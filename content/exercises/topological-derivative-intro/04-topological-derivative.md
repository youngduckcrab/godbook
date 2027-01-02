---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[변화의 크기에 맞는 함수 고르기]
다음 $j$와 $j_0$마다 적힌 크기 함수 $s$에 대한 첫 계수를 구하라. $\varepsilon$은 $0 < \varepsilon \le \frac14$이다.

1. $j(\varepsilon) = \cos\varepsilon$, $j_0 = 1$, $s(\varepsilon) = \varepsilon^2$
2. $j(\varepsilon) = \varepsilon^\varepsilon$, $j_0 = 1$, $s(\varepsilon) = \varepsilon\ln(1/\varepsilon)$
3. $j(\varepsilon) = \ln\bigl(1 + \ln(1/\varepsilon)\bigr) - \ln\ln(1/\varepsilon)$, $j_0 = 0$, $s(\varepsilon) = 1/\ln(1/\varepsilon)$
4. 2의 $j$의 변화를 $\varepsilon$으로 나누면, 또 $\sqrt{\varepsilon}$으로 나누면 어떻게 되는가?
:::

:::solution
**1.** $\cos\varepsilon - 1 = -2\sin^2(\varepsilon/2)$이므로([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3))
$$
\frac{\cos\varepsilon - 1}{\varepsilon^2} = -\frac12\Bigl(\frac{\sin(\varepsilon/2)}{\varepsilon/2}\Bigr)^2
$$
이다. 사인의 $0$에서의 미분계수는 $\cos 0 = 1$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]) 괄호 안은 $1$로 수렴한다. 첫 계수는 $-\frac12$이다.

**2.** $0 < \varepsilon < 1$에서 $s(\varepsilon) > 0$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $s(\varepsilon) = -\varepsilon\ln\varepsilon$은 $0$으로 가므로 $s$는 크기 함수이다. $h(\varepsilon) = \varepsilon\ln\varepsilon = -s(\varepsilon)$의 $0$에서의 $s$에 대한 첫 계수는 $-1$이다. $j = \exp(h)$이고 $\exp$의 $0$에서의 미분계수는 $1$이므로, [[topological-derivative|위상미분]]의 (4)에 의해 $j$의 $1$에서의 첫 계수는 $-1$이다.

**3.** $\varepsilon \le \frac14$이면 $\ln(1/\varepsilon) > 1$이므로 식에 든 로그가 모두 정해진다. 로그의 차를 합치면
$$
\begin{aligned}
j(\varepsilon) &= \ln\frac{1 + \ln(1/\varepsilon)}{\ln(1/\varepsilon)} \\
&= \ln(1 + s(\varepsilon))
\end{aligned}
$$
이다. $s$의 $0$에서의 $s$에 대한 첫 계수는 $1$이고, $y$의 함수 $\ln(1 + y)$의 $0$에서의 미분계수는 $1$이므로 위상미분의 (4)에 의해 첫 계수는 $1$이다.

**4.** $t(\varepsilon) = \varepsilon$이면 $t(\varepsilon)/s(\varepsilon) = 1/\ln(1/\varepsilon)$이 $0$으로 가고 2의 첫 계수는 음수이므로, 위상미분의 (3)의 (iii)에 의해 몫은 $-\infty$로 발산한다. $t(\varepsilon) = \sqrt{\varepsilon}$이면 $s(\varepsilon)/t(\varepsilon) = \sqrt{\varepsilon}\ln(1/\varepsilon)$이 $0$으로 가므로, (3)의 (i)에 의해 첫 계수는 $0$이다. $\varepsilon$은 이 변화에 견주어 너무 작고 $\sqrt{\varepsilon}$은 너무 크다.
:::

:::exercise[구멍을 낸 뒤의 평균]
$s$는 크기 함수이고, $D$는 $j$의 $j_0$에서의, $E$는 $h$의 $h_0$에서의 $s$에 대한 첫 계수라 하자.

1. $jh$의 $j_0h_0$에서의 $s$에 대한 첫 계수는 $Dh_0 + j_0E$임을 보여라.
2. $h_0 \ne 0$이면 $j/h$의 $j_0/h_0$에서의 $s$에 대한 첫 계수는 $(Dh_0 - j_0E)/h_0^2$임을 보여라.
3. $S \subseteq \mathbb{R}^2$가 조르당 가측이고 $z \in \operatorname{Int} S$이며, $F : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하고 $z$에서 연속이라 하자. $m = \operatorname{vol}(S)^{-1}\int_S F$는 $F$의 평균이다. $S - C(z, \varepsilon)$에서의 $F$의 평균의 $m$에서의 $\pi\varepsilon^2$에 대한 첫 계수를 구하라.
4. $S = C(0, 1)$, $F(x) = \lVert x \rVert^2$에서는 어느 $z$에 구멍을 낼 때 평균이 늘어나는가? $z = 0$이면 구멍을 낸 뒤의 평균을 $\varepsilon$의 식으로 구해 3을 확인하라.
:::

:::solution
**1.** [[topological-derivative|위상미분]]의 (1)에 의해 $h(\varepsilon)$은 $h_0$으로 수렴한다.
$$
\begin{aligned}
&\frac{j(\varepsilon)h(\varepsilon) - j_0h_0}{s(\varepsilon)} \\
&\ = \frac{j(\varepsilon) - j_0}{s(\varepsilon)}\,h(\varepsilon) + j_0\,\frac{h(\varepsilon) - h_0}{s(\varepsilon)}
\end{aligned}
$$
의 오른쪽은 $Dh_0 + j_0E$로 수렴한다.

**2.** $h(\varepsilon)$은 $0$이 아닌 $h_0$으로 수렴하므로 $0$의 오른쪽 가까이에서 $0$이 아니고 $h_0$과 부호가 같다. 위상미분의 (4)를 $0$을 포함하지 않고 $h_0$을 포함하는 반직선과 $\varphi(y) = 1/y$에 쓰면 $1/h$의 $1/h_0$에서의 첫 계수는 $-E/h_0^2$이다. 1을 $j$와 $1/h$에 쓰면
$$
\frac{D}{h_0} - \frac{j_0E}{h_0^2} = \frac{Dh_0 - j_0E}{h_0^2}
$$
이다.

**3.** [[topological-derivative-of-domain-integrals|영역 적분의 위상미분]]의 (1)에 의해 구멍을 낸 적분의 첫 계수는 $-F(z)$, 넓이의 첫 계수는 $-1$이다. $z$가 $S$의 내부의 점이므로 $\operatorname{vol}(S) > 0$이다. 2에 $j_0 = m\operatorname{vol}(S)$, $h_0 = \operatorname{vol}(S)$를 넣으면 첫 계수는
$$
\begin{aligned}
&\frac{-F(z)\operatorname{vol}(S) + m\operatorname{vol}(S)}{\operatorname{vol}(S)^2} \\
&\quad = \frac{m - F(z)}{\operatorname{vol}(S)}
\end{aligned}
$$
이다. 평균보다 작은 곳을 도려내면 평균이 늘어난다.

**4.** $\int_S F = 2\pi\int_0^1 \rho^3\,d\rho = \frac{\pi}{2}$이므로 $m = \frac12$이고, 첫 계수는 $\frac{1}{\pi}\bigl(\frac12 - \lVert z \rVert^2\bigr)$이다. $\lVert z \rVert < \frac{1}{\sqrt2}$이면 첫 계수가 양수이므로 작은 구멍을 낼 때 평균이 늘고, $\lVert z \rVert > \frac{1}{\sqrt2}$이면 준다. $\lVert z \rVert = \frac{1}{\sqrt2}$이면 첫 계수가 $0$이므로 이것만으로는 알 수 없다.

$z = 0$이면 평균은
$$
\frac{\frac{\pi}{2}(1 - \varepsilon^4)}{\pi(1 - \varepsilon^2)} = \frac12(1 + \varepsilon^2)
$$
이다. $\frac12$에서의 변화 $\frac12\varepsilon^2$을 $\pi\varepsilon^2$으로 나누면 $\frac{1}{2\pi}$이고 3의 값과 같다.
:::

:::exercise[원이 아닌 구멍과 두 구멍]
$S \subseteq \mathbb{R}^2$가 조르당 가측이고 $z \in \operatorname{Int} S$이며, $F : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하고 $z$에서 연속이라 하자. $\omega \subseteq \mathbb{R}^2$는 콤팩트이고 조르당 가측이며 $\operatorname{vol}(\omega) > 0$이다. 양수 $\varepsilon$에 대하여 $H_\varepsilon = \{z + \varepsilon y : y \in \omega\}$로 쓴다.

1. $\varepsilon$이 작으면 $H_\varepsilon \subseteq S$이고, $\int_{S - H_\varepsilon} F$의 $\int_S F$에서의 $\varepsilon^2\operatorname{vol}(\omega)$에 대한 첫 계수는 $-F(z)$임을 보여라.
2. $H_\varepsilon$이 중심이 $z$이고 한 변의 길이가 $2\varepsilon$인 정사각형일 때, $\pi\varepsilon^2$에 대한 첫 계수를 구하라.
3. $z_1$, $z_2$가 $\operatorname{Int} S$의 서로 다른 점이고 $F$가 두 점에서 연속이며 $\alpha > 0$이라 하자. $S$에서 두 원판 $C(z_1, \varepsilon)$과 $C(z_2, \alpha\varepsilon)$을 모두 뺀 집합 위의 $F$의 적분의 $\pi\varepsilon^2$에 대한 첫 계수를 구하라.
:::

:::solution
**1.** $\omega$는 유계이므로 $\omega \subseteq C(0, \rho)$인 양수 $\rho$가 있고 $H_\varepsilon \subseteq C(z, \rho\varepsilon)$이다. $z$는 $S$의 내부의 점이므로 $\varepsilon$이 작으면 $H_\varepsilon \subseteq S$이다. $y$에서의 값이 $z + \varepsilon y$인 사상은 단사이고 행렬식이 $\varepsilon^2$이므로, [[change-of-variables-theorem|변수 바꾸기 정리]]의 (2)에 의해 $H_\varepsilon$은 조르당 가측이고 $\operatorname{vol}(H_\varepsilon) = \varepsilon^2\operatorname{vol}(\omega)$이다. 이 수를 $s(\varepsilon)$이라 하면 크기 함수이다. $S - H_\varepsilon$의 경계는 $\partial S \cup \partial H_\varepsilon$에 포함되므로 부피가 $0$이고, $S - H_\varepsilon$도 조르당 가측이다([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)).

[[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (4)에 의해
$$
\int_{S - H_\varepsilon} F - \int_S F = -\int_{H_\varepsilon} F
$$
이다. $\eta > 0$이라 하자. $F$가 $z$에서 연속이므로 $\varepsilon$이 작으면 $H_\varepsilon$의 모든 점에서 $|F(x) - F(z)| \le \eta$이다. 그러면 같은 항목의 (2)에 의해
$$
\Bigl|\int_{H_\varepsilon} F - F(z)s(\varepsilon)\Bigr| \le \eta\,s(\varepsilon)
$$
이다. $s(\varepsilon)$으로 나누면 몫이 $-F(z)$로 수렴함을 얻는다.

**2.** $\omega = \{y : -1 \le y_1 \le 1,\ -1 \le y_2 \le 1\}$이고 $\operatorname{vol}(\omega) = 4$이다. $4\varepsilon^2 = \frac4\pi \cdot \pi\varepsilon^2$이므로 [[topological-derivative|위상미분]]의 (3)의 (i)에 의해 첫 계수는 $-\frac4\pi F(z)$이다. 도려낸 넓이로 나누면 구멍의 모양이 보이지 않지만, 다른 넓이로 나누면 두 넓이의 비가 계수에 남는다.

**3.** $\varepsilon$이 작으면 두 원판은 서로소이고 $S$에 포함된다. 조르당 가측 집합 위의 적분의 성질의 (4)를 두 번 쓰면 적분의 변화는 두 원판 위의 적분의 합에 $-1$을 곱한 것이다. 첫째 원판의 몫은 [[topological-derivative-of-domain-integrals|영역 적분의 위상미분]]의 (1)에 의해 첫 계수 $-F(z_1)$을 준다. 둘째 원판의 몫은 $\pi(\alpha\varepsilon)^2$에 대한 첫 계수가 $-F(z_2)$이므로 $\pi\varepsilon^2$에 대한 첫 계수는 $-\alpha^2F(z_2)$이다. 위상미분의 (2)에 의해 답은
$$
-F(z_1) - \alpha^2F(z_2)
$$
이다. 고정된 함수를 적분할 때에는 두 구멍의 몫이 그대로 더해진다.
:::

:::exercise[가운데에서 0 인 하중과 노이만 구멍]
$0 < \varepsilon < R$이고 $K_\varepsilon = \{x \in \mathbb{R}^2 : \varepsilon \le \lVert x \rVert \le R\}$이라 하자. $\rho = \lVert x \rVert$로 쓰고
$$
\begin{aligned}
u(x) &= \frac{R^4 - \rho^4}{16}, \\
u_\varepsilon(x) &= \frac{R^4 - \rho^4}{16} + \frac{\varepsilon^4}{4}\ln\frac{\rho}{R}
\end{aligned}
$$
로 둔다($u_\varepsilon$은 $x \ne 0$에서 정한다).

1. $u_\varepsilon$이 하중 $\rho^2$의 문제에 방식 (가)로 원점에 구멍을 낸 문제의 해임을 보여라. 곧 $-\operatorname{lap} u_\varepsilon = \rho^2$, $\rho = R$에서 $u_\varepsilon = 0$, $\rho = \varepsilon$에서 $\langle \operatorname{grad} u_\varepsilon(x), x \rangle = 0$임을 확인하고, 이런 함수는 $K_\varepsilon$에서 하나뿐임을 말하라.
2. $\int_{K_\varepsilon} u_\varepsilon$의 $\int_{C(0, R)} u$에서의 $\pi\varepsilon^2$에 대한 첫 계수를 구하라.
3. 컴플라이언스 $\int_{K_\varepsilon} \rho^2u_\varepsilon$의 $\int_{C(0, R)} \rho^2u$에서의 첫 계수를 $\pi\varepsilon^2$과 $\varepsilon^4$에 대하여 각각 구하라.
:::

:::solution
**1.** $\operatorname{lap}\rho^4 = 16\rho^2$이고, $\ln\rho$는 원점 밖에서 조화함수이다. 실제로 $\operatorname{grad}\ln\rho = x/\rho^2$이고 $\operatorname{div}(x/\rho^2) = 2/\rho^2 - 2\rho^2/\rho^4 = 0$이다. 따라서 $-\operatorname{lap} u_\varepsilon = \rho^2$이다. $\rho = R$에서 두 항은 모두 $0$이다. 또
$$
\langle \operatorname{grad} u_\varepsilon(x), x \rangle = -\frac{\rho^4}{4} + \frac{\varepsilon^4}{4}
$$
이므로 $\rho = \varepsilon$에서 $0$이다. 해가 하나뿐이라는 것은 [[radial-neumann-hole|동심원 노이만 구멍]]의 (1)이다. 그 진술은 두 함수의 라플라시안이 같다는 것만 요구하므로 하중이 $1$이 아니어도 쓸 수 있다.

**2.** 아래의 적분은 모두 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)로 구한다. 부분적분하면
$$
\begin{aligned}
&\int_\varepsilon^R \rho\ln\frac{\rho}{R}\,d\rho \\
&\quad = -\frac{R^2 - \varepsilon^2}{4} + \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\int_\varepsilon^R \rho(R^4 - \rho^4)\,d\rho \\
&\quad = \frac{R^6}{3} - \frac{R^4\varepsilon^2}{2} + \frac{\varepsilon^6}{6}
\end{aligned}
$$
이다. 첫 식에 $\frac{\pi\varepsilon^4}{2}$, 둘째 식에 $\frac{\pi}{8}$를 곱해 더하면
$$
\begin{aligned}
&\int_{K_\varepsilon} u_\varepsilon = \frac{\pi R^6}{24} - \frac{\pi R^4\varepsilon^2}{16} \\
&\quad - \frac{\pi R^2\varepsilon^4}{8} + \frac{\pi\varepsilon^6}{4}\ln\frac{R}{\varepsilon} + \frac{7\pi\varepsilon^6}{48}
\end{aligned}
$$
이다. 첫 항은 $\int_{C(0, R)} u$이다. $\varepsilon^4\ln(R/\varepsilon)$은 $0$으로 가므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)) $\pi\varepsilon^2$에 대한 첫 계수는 $-\frac{R^4}{16}$이다. 이것은 $-u(0)$, 곧 구멍에서 사라진 적분의 몫뿐이다. 하중이 $1$일 때와 달리 해가 바뀐 몫은 더 작은 크기이다.

**3.** 같은 방법으로
$$
\begin{aligned}
&\int_\varepsilon^R \rho^3\ln\frac{\rho}{R}\,d\rho \\
&\quad = -\frac{R^4 - \varepsilon^4}{16} + \frac{\varepsilon^4}{4}\ln\frac{R}{\varepsilon}, \\
&\int_\varepsilon^R \rho^3(R^4 - \rho^4)\,d\rho \\
&\quad = \frac{R^8}{8} - \frac{R^4\varepsilon^4}{4} + \frac{\varepsilon^8}{8}
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\int_{K_\varepsilon} \rho^2u_\varepsilon = \frac{\pi R^8}{64} - \frac{\pi R^4\varepsilon^4}{16} \\
&\quad + \frac{\pi\varepsilon^8}{8}\ln\frac{R}{\varepsilon} + \frac{3\pi\varepsilon^8}{64}
\end{aligned}
$$
이다. 첫 항은 구멍이 없을 때의 값이다. $\pi\varepsilon^2$에 대한 첫 계수는 $0$이고 $\varepsilon^4$에 대한 첫 계수는 $-\frac{\pi R^4}{16}$이다. 하중도 해의 기울기도 원점에서 $0$이므로, 컴플라이언스는 구멍의 넓이보다 훨씬 작은 양만 바뀐다.
:::

:::exercise[구멍의 원 위의 값을 바꾸기]
$0 < \varepsilon < R$이고 $K_\varepsilon$은 앞 문제의 것이다. $\Lambda = \ln(R/\varepsilon)$로 쓴다. $u$와 $u_\varepsilon$은 [[radial-dirichlet-hole|동심원 디리클레 구멍]]의 함수이고 $C_0 = \int_{C(0, R)} u = \frac{\pi R^4}{8}$이다. 실수 $g$에 대하여 $x \ne 0$에서
$$
w_\varepsilon(x) = u_\varepsilon(x) + \frac{g}{\Lambda}\ln\frac{R}{\lVert x \rVert}
$$
로 둔다.

1. $w_\varepsilon$이 $-\operatorname{lap} w_\varepsilon = 1$, $\lVert x \rVert = R$에서 $0$, $\lVert x \rVert = \varepsilon$에서 $g$를 만족함을 보이고, 이런 함수가 $K_\varepsilon$에서 하나뿐임을 보여라. 방식 (나)에서 구멍의 원 위의 값 $0$을 $g$로 바꾼 것이다.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\int_{K_\varepsilon} w_\varepsilon = \int_{K_\varepsilon} u_\varepsilon \\
   &\quad + g\Bigl(\frac{\pi(R^2 - \varepsilon^2)}{2\Lambda} - \pi\varepsilon^2\Bigr)
   \end{aligned}
   $$
3. $1/\Lambda$에 대한 $\int_{K_\varepsilon} w_\varepsilon$의 $C_0$에서의 첫 계수를 구하라. 이 값이 $0$인 $g$는 무엇인가?
4. 3에서 찾은 $g$에서 $\pi\varepsilon^2$에 대한 첫 계수를 구하고 뜻을 설명하라.
:::

:::solution
**1.** $\ln\lVert x \rVert$는 원점 밖에서 조화함수이므로 더한 항은 라플라시안을 바꾸지 않는다. 더한 항은 $\lVert x \rVert = R$에서 $0$, $\lVert x \rVert = \varepsilon$에서 $g$이고 $u_\varepsilon$은 두 원에서 $0$이므로 경계값이 맞다. $K_\varepsilon$에서 연속이고 내부에서 두 번 연속미분가능한 $w$가 같은 조건을 만족하면 $w - \frac{g}{\Lambda}\ln\frac{R}{\lVert x \rVert}$는 두 원에서 $0$이고 내부에서 라플라시안이 $-1$이다. 동심원 디리클레 구멍의 (1)에 의해 이 함수는 $u_\varepsilon$이고, 따라서 $w = w_\varepsilon$이다.

**2.** [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해
$$
\begin{aligned}
&\int_{K_\varepsilon} \ln\frac{R}{\lVert x \rVert}\,dx = 2\pi\int_\varepsilon^R \rho\ln\frac{R}{\rho}\,d\rho \\
&\quad = 2\pi\Bigl(\frac{R^2 - \varepsilon^2}{4} - \frac{\varepsilon^2\Lambda}{2}\Bigr)
\end{aligned}
$$
이다. $g/\Lambda$를 곱하면 된다.

**3.** 동심원 디리클레 구멍의 (4)에 의해 $\int_{K_\varepsilon} u_\varepsilon$의 $C_0$에서의 $1/\Lambda$에 대한 첫 계수는 $-\frac{\pi R^4}{8}$이다. 2의 둘째 항을 $1/\Lambda$로 나누면 $g\bigl(\frac{\pi}{2}(R^2 - \varepsilon^2) - \pi\varepsilon^2\Lambda\bigr)$이고, $\varepsilon^2\Lambda$는 $0$으로 가므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)) 극한은 $\frac{\pi R^2g}{2}$이다. 더하면 첫 계수는
$$
\frac{\pi R^2}{2}\Bigl(g - \frac{R^2}{4}\Bigr)
$$
이다. $0$인 것은 정확히 $g = \frac{R^2}{4} = u(0)$일 때이다. 구멍이 작을 때, 원 위의 값이 $u(0)$보다 작으면 적분이 줄고 $u(0)$보다 크면 는다.

**4.** 동심원 디리클레 구멍의 (2)와 위의 2에 $g = \frac{R^2}{4}$을 넣으면 $\frac{1}{\Lambda}$의 $\pi R^4$의 항이 서로 지워지고
$$
\begin{aligned}
\int_{K_\varepsilon} w_\varepsilon - C_0 = {}&-\frac{\pi R^2\varepsilon^2}{4} \\
&+ \frac{\pi\varepsilon^2(R^2 - \varepsilon^2)}{8\Lambda} \\
&- \frac{\pi\varepsilon^4}{8}
\end{aligned}
$$
이다. $\pi\varepsilon^2$으로 나누면 둘째 항과 셋째 항은 $0$으로 가므로 첫 계수는 $-\frac{R^2}{4} = -u(0)$이다. 구멍에서 사라진 적분의 몫만 첫 계수에 남는다. $1/\Lambda$의 크기로 나타나는 변화는 구멍이 있다는 것만으로 생기지 않고, 구멍의 원 위의 값이 원래의 해의 값 $u(0)$과 다를 때 생긴다.
:::

:::exercise[기울기가 0 인 점의 노이만 구멍]
$0 < \varepsilon < 1$이고 $K_\varepsilon = \{x \in \mathbb{R}^2 : \varepsilon \le \lVert x \rVert \le 1\}$이라 하자. $P(x) = x_1^2 - x_2^2$이고 $x \ne 0$에서
$$
v(x) = \frac{P(x)}{1 + \varepsilon^4}\Bigl(1 + \frac{\varepsilon^4}{\lVert x \rVert^4}\Bigr)
$$
로 둔다.

1. $v$는 원점 밖에서 조화함수이고, $\lVert x \rVert = 1$이면 $v(x) = P(x)$, $\lVert x \rVert = \varepsilon$이면 $\langle \operatorname{grad} v(x), x \rangle = 0$임을 보여라.
2. $\int_{K_\varepsilon} \lVert \operatorname{grad} v \rVert^2 = 2\pi\,\dfrac{1 - \varepsilon^4}{1 + \varepsilon^4}$임을 보여라.
3. 구멍이 없을 때의 에너지 $\int_{C(0, 1)} \lVert \operatorname{grad} P \rVert^2$을 구하고, 이 값에서의 2의 첫 계수를 $\pi\varepsilon^2$과 $\varepsilon^4$에 대하여 각각 구하라.
4. 경계값이 $x_1$일 때에는 $\pi\varepsilon^2$에 대한 첫 계수가 $0$이 아니었다. 무엇이 다른가?
:::

:::solution
$\rho = \lVert x \rVert$로 쓴다.

**1.** $\operatorname{lap} P = 2 - 2 = 0$이고 $\langle \operatorname{grad} P, x \rangle = 2P$이다. 원점 밖에서 $\operatorname{grad}\rho^{-4} = -4\rho^{-6}x$이고 $\operatorname{lap}\rho^{-4} = 16\rho^{-6}$이므로
$$
\begin{aligned}
&\operatorname{lap}(\rho^{-4}P) \\
&\ = P\operatorname{lap}\rho^{-4} + 2\langle \operatorname{grad}\rho^{-4}, \operatorname{grad} P \rangle \\
&\ = 16\rho^{-6}P - 16\rho^{-6}P = 0
\end{aligned}
$$
이다. 따라서 $v$는 조화함수이다. $\rho = 1$을 넣으면 $v = P$이다. 또
$$
\begin{aligned}
&\langle \operatorname{grad}(\rho^{-4}P), x \rangle \\
&\quad = -4\rho^{-4}P + 2\rho^{-4}P = -2\rho^{-4}P
\end{aligned}
$$
이므로
$$
\langle \operatorname{grad} v(x), x \rangle = \frac{2P(x)}{1 + \varepsilon^4}\Bigl(1 - \frac{\varepsilon^4}{\rho^4}\Bigr)
$$
이고 $\rho = \varepsilon$에서 $0$이다.

**2.** $v$가 조화함수이므로 $\operatorname{div}(v\operatorname{grad} v) = \lVert \operatorname{grad} v \rVert^2$이다([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (8)의 (ii)). $K_\varepsilon$과 그 내부 위의 적분은 원 두 개만큼 다르고 원의 부피는 $0$이므로, [[hadamard-formula|아다마르 공식]]의 (1)에 의해 에너지는 $v\,\partial_\nu v$의 경계 적분이다. 안쪽 원에서는 $\partial_\nu v = 0$이다. 바깥 원에서는 $\nu = x$이므로 $\partial_\nu v = 2P\,\frac{1 - \varepsilon^4}{1 + \varepsilon^4}$이고 $v = P$이다. 바깥 원에서 $P = \cos^2\theta - \sin^2\theta = \cos 2\theta$이므로 에너지는
$$
\begin{aligned}
&2\,\frac{1 - \varepsilon^4}{1 + \varepsilon^4}\int_0^{2\pi} \cos^2 2\theta\,d\theta \\
&\quad = 2\pi\,\frac{1 - \varepsilon^4}{1 + \varepsilon^4}
\end{aligned}
$$
이다.

**3.** $\lVert \operatorname{grad} P \rVert^2 = 4\rho^2$이므로 구멍이 없을 때의 에너지는 $2\pi\int_0^1 4\rho^3\,d\rho = 2\pi$이다. 변화는
$$
2\pi\,\frac{1 - \varepsilon^4}{1 + \varepsilon^4} - 2\pi = -\frac{4\pi\varepsilon^4}{1 + \varepsilon^4}
$$
이므로 $\pi\varepsilon^2$에 대한 첫 계수는 $0$, $\varepsilon^4$에 대한 첫 계수는 $-4\pi$이다.

**4.** 구멍을 내는 점에서 원래 함수의 기울기가 다르다. $x_1$의 기울기는 어디서나 길이가 $1$이고 $P$의 기울기는 원점에서 영벡터이다. 구멍의 둘레에서 $\langle \operatorname{grad} P, x \rangle = 2P$는 크기가 $2\varepsilon^2$을 넘지 않아서, 노이만 조건을 맞추려고 해를 바꿀 양이 그만큼 작다. 구멍 자리에 있던 에너지도 $2\pi\varepsilon^4$뿐이다. 넓이로 나눈 첫 계수가 $0$이라는 것은 그 점에서 에너지가 더 작은 크기로 바뀐다는 뜻이다.
:::

:::exercise[구간에서 다른 무게로 재기]
$0 < c < 1$, $k > 0$, $\kappa = (1 - k)/k$이고 $u$, $u_\varepsilon$, $A_\varepsilon$은 [[inclusion-in-an-interval|구간의 작은 부분의 전도율]]의 것이며 $\varepsilon$은 $\varepsilon < c$, $\varepsilon < 1 - c$인 양수이다. $h : [0, 1] \to \mathbb{R}$는 연속이고, $q : [0, 1] \to \mathbb{R}$는 $-q'' = h$, $q(0) = q(1) = 0$인 두 번 미분가능한 함수라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\int_0^1 hu_\varepsilon - \int_0^1 hu \\
   &\quad = \kappa\int_{c - \varepsilon}^{c + \varepsilon} q'(x)(A_\varepsilon - x)\,dx
   \end{aligned}
   $$
2. $\int_0^1 hu_\varepsilon$의 $\int_0^1 hu$에서의 $2\varepsilon$에 대한 첫 계수는 $\kappa\,u'(c)\,q'(c)$임을 보여라.
3. $h(x) = x$일 때 첫 계수를 $c$와 $\kappa$로 적어라. 전도율을 낮추었는데($k < 1$) 첫 계수가 음수인 $c$가 있는가?
:::

:::solution
**1.** $p(x) = A_\varepsilon - x$로 쓰자. $u_\varepsilon$은 연속이고 $u_\varepsilon(0) = u_\varepsilon(1) = 0$이며, 네 점 $0$, $1$, $c \pm \varepsilon$ 밖에서 $u_\varepsilon' = p/\gamma_\varepsilon$이다. $[0, c - \varepsilon]$, $[c - \varepsilon, c + \varepsilon]$, $[c + \varepsilon, 1]$의 각각에서 부분적분하여 더하면, $q'u_\varepsilon$이 연속이므로 이은 자리의 값이 서로 지워지고 양 끝의 값은 $0$이다. 따라서
$$
\begin{aligned}
\int_0^1 hu_\varepsilon &= -\int_0^1 q''u_\varepsilon \\
&= \int_0^1 \frac{q'p}{\gamma_\varepsilon}
\end{aligned}
$$
이다. $1/\gamma_\varepsilon$은 가운데 구간에서 $\frac1k = 1 + \kappa$이고 그 밖에서 $1$이므로
$$
\int_0^1 hu_\varepsilon = \int_0^1 q'p + \kappa\int_{c - \varepsilon}^{c + \varepsilon} q'p
$$
이다. 첫 항은
$$
\begin{aligned}
&\int_0^1 q'p \\
&\ = A_\varepsilon(q(1) - q(0)) - \int_0^1 xq'(x)\,dx \\
&\ = \int_0^1 q
\end{aligned}
$$
이어서 $\varepsilon$과 $k$에 관계없다. $k = 1$이면 $\kappa = 0$이고 $u_\varepsilon = u$이므로 이 값은 $\int_0^1 hu$이다.

**2.** $\varepsilon \to 0$일 때 $A_\varepsilon = \dfrac{\frac12 + 2\varepsilon c\kappa}{1 + 2\varepsilon\kappa}$는 $\frac12$로 수렴한다. [[mean-value-theorem-for-integrals|적분의 평균값 정리]]의 (1)에 의해 $[c - \varepsilon, c + \varepsilon]$의 어떤 점 $\xi_\varepsilon$에서
$$
\begin{aligned}
&\frac{1}{2\varepsilon}\int_{c - \varepsilon}^{c + \varepsilon} q'(x)(A_\varepsilon - x)\,dx \\
&\quad = q'(\xi_\varepsilon)(A_\varepsilon - \xi_\varepsilon)
\end{aligned}
$$
이다. $\xi_\varepsilon$은 $c$로 가고 $q'$은 연속이므로 이 값은 $q'(c)(\frac12 - c) = q'(c)u'(c)$로 수렴한다. $\kappa$를 곱하면 된다.

**3.** $q(x) = \frac16(x - x^3)$이고 $q'(c) = \frac16(1 - 3c^2)$이므로 첫 계수는
$$
\frac{\kappa}{6}\Bigl(\frac12 - c\Bigr)(1 - 3c^2)
$$
이다. $k < 1$이면 $\kappa > 0$이고, 이 값은 정확히 $\frac12 < c < \frac{1}{\sqrt3}$일 때 음수이다. $h = 1$이면 $q = u$이어서 첫 계수가 $\kappa u'(c)^2$이고 부호가 $\kappa$로 정해지지만, 다른 무게로 재면 해의 기울기와 수반 상태의 기울기의 부호가 다른 곳이 있을 수 있다. 그런 곳에서는 전도율을 낮추어도 무게를 준 적분이 줄어든다.
:::
