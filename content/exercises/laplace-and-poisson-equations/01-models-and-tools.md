---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[단위구면에서 좌표의 네제곱의 평균]
$n$은 자연수이고 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]이다.

1. $u(x) = x_1^4$의 구면 평균 $M_{u,0}(r)$의 도함수를 구하고, 그것으로 $\mathsf{m}(\omega_1^4)$을 구하라.
2. $n \ge 2$일 때 $\mathsf{m}(\omega_1^2\omega_2^2)$을 구하라.
3. $\bigl(\omega_1^2 + \cdots + \omega_n^2\bigr)^2 = 1$의 평균을 내어 두 답이 서로 맞는지 확인하라.
:::

:::solution
**1.** $u$는 $\mathbb{R}^n$에서 두 번 연속미분가능하고 $\operatorname{lap} u = 12x_1^2$이다. 먼저 이것을 공 위에서 적분한다. $x_1^2$의 구면 평균은 $M(s) = \mathsf{m}(s^2\omega_1^2) = s^2/n$이다(ℝⁿ 의 구면 위의 평균의 (3)의 (ii)). $x_1^2 \ge 0$이므로 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에서
$$
\begin{aligned}
\int_{B(0, r)} x_1^2\,dx &= n\kappa_n\int_0^r s^{n-1}\,\frac{s^2}{n}\,ds \\
&= \frac{\kappa_nr^{n+2}}{n + 2}
\end{aligned}
$$
이다. 적분에서 원점 하나를 빼도 값은 같다. 이제 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (2)에 의해 $r > 0$에서
$$
\begin{aligned}
M_{u,0}'(r) &= \frac{1}{n\kappa_nr^{n-1}}\cdot\frac{12\kappa_nr^{n+2}}{n + 2} \\
&= \frac{12r^3}{n(n + 2)}
\end{aligned}
$$
이다. $M_{u,0}(0) = u(0) = 0$이므로 $M_{u,0}(r) = \dfrac{3r^4}{n(n + 2)}$이다. $r = 1$을 넣으면
$$
\mathsf{m}(\omega_1^4) = \frac{3}{n(n + 2)}
$$
이다. $n = 1$이면 $1$이고, $\omega_1 = \pm 1$이므로 맞다.

**2.** $v(x) = x_1^2x_2^2$이면 $\operatorname{lap} v = 2x_1^2 + 2x_2^2$이다. $\mathsf{m}(\omega_2^2) = 1/n$이므로 $x_2^2$의 적분도 1에서 구한 값과 같고
$$
\begin{aligned}
M_{v,0}'(r) &= \frac{1}{n\kappa_nr^{n-1}}\cdot\frac{4\kappa_nr^{n+2}}{n + 2} \\
&= \frac{4r^3}{n(n + 2)}
\end{aligned}
$$
이다. 적분하고 $r = 1$을 넣으면 $\mathsf{m}(\omega_1^2\omega_2^2) = \dfrac{1}{n(n + 2)}$이다.

**3.** 왼쪽을 펼치면 $\omega_i^4$이 $n$개, $i \ne j$인 $\omega_i^2\omega_j^2$이 $n(n - 1)$개 나온다. 좌표의 순서를 바꾸는 행렬은 직교행렬이므로 ℝⁿ 의 구면 위의 평균의 (3)에 의해 같은 종류의 항은 평균이 모두 같다. 따라서 평균은
$$
\begin{aligned}
&n\cdot\frac{3}{n(n + 2)} + n(n - 1)\cdot\frac{1}{n(n + 2)} \\
&\quad = \frac{3 + (n - 1)}{n + 2} = 1
\end{aligned}
$$
이고 오른쪽의 평균 $1$과 같다.

구면 위에서 직접 적분하지 않았다. 라플라시안을 한 번 취하면 차수가 둘 낮은 다항식의 적분이 되고, 그 값은 이미 알고 있기 때문이다.
:::

:::exercise[바깥으로 갈수록 열이 잘 통하는 껍질]
$\Omega = \{x \in \mathbb{R}^3 : 1 < \lVert x \rVert < 2\}$인 물질의 열전도율이 $\gamma(x) = \lVert x \rVert$이고 안에서 생기는 열은 없다. 안쪽 면의 온도는 $1$, 바깥쪽 면의 온도는 $0$이다.

1. $\lVert x \rVert$만으로 정해지는 온도 $u$를 구하고, $1 < r < 2$일 때 반지름이 $r$인 구면을 지나 밖으로 나가는 열의 양을 구하라.
2. $C^1(\overline{\Omega})$에 들고 $\Omega$에서 두 번 연속미분가능한 온도는 1의 $u$뿐임을 보여라. 방사형이라고 가정하지 않는다.
:::

:::solution
**1.** [[steady-state-models|정상 상태의 모형]]의 (2)에 의해 방정식은 $\operatorname{div}(\gamma\operatorname{grad} u) = 0$이다. $u(x) = \varphi(r)$, $r = \lVert x \rVert$로 놓자. $\operatorname{grad} u(x) = \varphi'(r)\,x/r$이므로
$$
\gamma(x)\operatorname{grad} u(x) = \varphi'(r)\,x
$$
이고, [[vector-fields-and-forms|벡터장과 형식]]의 (7)의 (ii)와 $\operatorname{div} x = 3$에서
$$
\begin{aligned}
\operatorname{div}\bigl(\varphi'(r)x\bigr) &= 3\varphi'(r) + r\varphi''(r) \\
&= r^{-2}\bigl(r^3\varphi'\bigr)'(r)
\end{aligned}
$$
이다. 따라서 $r^3\varphi'$은 상수이고 $\varphi(r) = \alpha r^{-2} + \beta$ 꼴이다. $\varphi(1) = 1$, $\varphi(2) = 0$에서 $\alpha = \frac43$, $\beta = -\frac13$이므로
$$
u(x) = \frac13\Bigl(\frac{4}{\lVert x \rVert^2} - 1\Bigr)
$$
이다. 열류는 $X = -\gamma\operatorname{grad} u = \dfrac{8}{3r^3}\,x$이고, 반지름이 $r$인 구면에서 바깥쪽 성분은 $\dfrac{8}{3r^2}$이다. 넓이 $4\pi r^2$을 곱하면 나가는 양은
$$
4\pi r^2\cdot\frac{8}{3r^2} = \frac{32\pi}{3}
$$
이다. $r$에 따르지 않는다. 안에서 생기는 열이 없으니 당연한 일이다.

**2.** $\Omega$는 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (i), (ii)에 의해 경계가 매끄럽다. 두 온도의 차를 $w$라 하자. $w \in C^1(\overline{\Omega})$이고 $\partial\Omega$에서 $w = 0$이며 $\operatorname{div}(\gamma\operatorname{grad} w) = 0$이다. $X = w\gamma\operatorname{grad} w$로 두면 $X$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하며, 벡터장과 형식의 (7)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{div} X &= w\operatorname{div}(\gamma\operatorname{grad} w) \\
&\quad + \gamma\lVert \operatorname{grad} w \rVert^2 \\
&= \gamma\lVert \operatorname{grad} w \rVert^2 \ge 0
\end{aligned}
$$
이다. [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)에서
$$
\int_\Omega \gamma\lVert \operatorname{grad} w \rVert^2 = \int_{\partial\Omega} w\gamma\,\partial_\nu w\,d\sigma = 0
$$
이다. 왼쪽의 피적분함수는 연속이고 $0$ 이상이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 모든 점에서 $0$이다. $\gamma > 0$이므로 $\operatorname{grad} w = 0$이다. 껍질 $\Omega$의 두 점은 반지름 방향의 선분과 구면 위의 호로 이어지므로 $\Omega$는 연결이고, [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $w$는 상수이다. $w$는 $\overline{\Omega}$에서 연속이고 경계에서 $0$이므로 $w = 0$이다.

전도율이 상수가 아니면 $u$는 조화함수가 아니므로 라플라시안에 대한 유일성 정리를 그대로 쓸 수 없다. 그러나 발산 정리에 넣을 벡터장을 $w\gamma\operatorname{grad} w$로 바꾸면 같은 논법이 통한다.
:::

:::exercise[라플라시안이 1 이고 경계에서 0 인 함수의 기울기]
$\Omega \subseteq \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합이고, $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$는 $\Omega$에서 $\operatorname{lap} u = 1$, $\partial\Omega$에서 $u = 0$을 만족한다고 하자.

1. $\displaystyle\int_\Omega \lVert \operatorname{grad} u \rVert^2 = -\int_\Omega u$임을 보여라.
2. $h \in C^1(\overline{\Omega})$가 $\Omega$에서 조화이면 $\displaystyle\int_\Omega h = \int_{\partial\Omega} h\,\partial_\nu u\,d\sigma$임을 보여라.
3. $\partial_\nu u$가 $\partial\Omega$에서 상수 $c$라 하자. $c$를 $\Omega$의 부피와 $|\partial\Omega|$로 나타내고, 2의 모든 $h$에서 $\Omega$ 위의 평균과 경계 위의 평균이 같음을 보여라.
4. $\Omega = \{x \in \mathbb{R}^3 : 1 < \lVert x \rVert < 2\}$일 때 $u$를 구하고, $h(x) = \lVert x \rVert^{-1}$로 2의 등식을 확인하라. 두 평균은 같은가?
:::

:::solution
**1.** [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (3)을 $v = u$로 쓴다. 경계에서 $u = 0$이므로
$$
\begin{aligned}
&\int_\Omega \bigl(u + \lVert \operatorname{grad} u \rVert^2\bigr) \\
&\quad = \int_{\partial\Omega} u\,\partial_\nu u\,d\sigma = 0
\end{aligned}
$$
이다. $u$와 $\lVert \operatorname{grad} u \rVert^2$은 $\overline{\Omega}$에서 연속이라 유계이므로 나누어 적을 수 있다.

**2.** 같은 항목의 (4)를 $u$와 $v = h$로 쓴다. $\operatorname{lap} h = 0$이고 경계에서 $u = 0$이므로
$$
\begin{aligned}
\int_\Omega h &= \int_\Omega \bigl(h\operatorname{lap} u - u\operatorname{lap} h\bigr) \\
&= \int_{\partial\Omega} \bigl(h\,\partial_\nu u - u\,\partial_\nu h\bigr)\,d\sigma \\
&= \int_{\partial\Omega} h\,\partial_\nu u\,d\sigma
\end{aligned}
$$
이다.

**3.** 2에 $h = 1$을 넣으면 $\int_\Omega 1 = c\,|\partial\Omega|$이므로 $c = \Bigl(\int_\Omega 1\Bigr)/|\partial\Omega|$이다. 이것을 2에 넣고 $\int_\Omega 1$로 나누면
$$
\frac{\int_\Omega h}{\int_\Omega 1} = \frac{1}{|\partial\Omega|}\int_{\partial\Omega} h\,d\sigma
$$
이다. 예를 들어 $\Omega = B(0, R)$이면 $u = (\lVert x \rVert^2 - R^2)/(2n)$이고 $\partial_\nu u = R/n$은 상수이다.

**4.** $u(x) = \varphi(r)$로 놓으면 $(r^2\varphi')' = r^2$이므로 $\varphi = \dfrac{r^2}{6} + \dfrac{\alpha}{r} + \beta$이다. $\varphi(1) = \varphi(2) = 0$에서 $\alpha = 1$, $\beta = -\frac76$이다. 곧
$$
u(x) = \frac{\lVert x \rVert^2}{6} + \frac{1}{\lVert x \rVert} - \frac76
$$
이고 $\varphi'(r) = \dfrac r3 - \dfrac{1}{r^2}$이다. 바깥쪽 단위법벡터는 $\lVert x \rVert = 2$에서 $x/2$, $\lVert x \rVert = 1$에서 $-x$이므로 $\partial_\nu u$는 바깥 구면에서 $\frac23 - \frac14 = \frac5{12}$, 안쪽 구면에서 $-\bigl(\frac13 - 1\bigr) = \frac23$이다.

$h = 1/r$이면 2의 왼쪽은
$$
4\pi\int_1^2 r^2\cdot\frac1r\,dr = 6\pi
$$
이고, 오른쪽은
$$
\begin{aligned}
&4\pi\cdot 1\cdot\frac23 + 16\pi\cdot\frac12\cdot\frac5{12} \\
&\quad = \frac{8\pi}{3} + \frac{10\pi}{3} = 6\pi
\end{aligned}
$$
이다. 두 평균은 다르다. $\Omega$ 위의 평균은 $6\pi$를 부피 $\frac{28\pi}{3}$로 나눈 $\frac9{14}$이고, 경계 위의 평균은
$$
\frac{4\pi\cdot 1 + 16\pi\cdot\frac12}{20\pi} = \frac35
$$
이다. 이 껍질에서는 $\partial_\nu u$가 상수가 아니므로 3에 어긋나지 않는다.
:::

:::exercise[로뱅 조건의 계수를 바꾸며 본 공]
$R > 0$이고 $\beta$는 $0$이 아닌 실수이다. $B(0, R) \subseteq \mathbb{R}^n$에서
$$
\begin{aligned}
\operatorname{lap} u &= 1 & &(\lVert x \rVert < R), \\
\partial_\nu u + \beta u &= 0 & &(\lVert x \rVert = R)
\end{aligned}
$$
을 생각한다.

1. $\lVert x \rVert$만으로 정해지는 고전적 해를 하나 구하라. $\beta > 0$이면 고전적 해는 이것뿐임을 보여라.
2. $\beta \to \infty$일 때 그 해는 어떤 문제의 해로 가는가?
3. $\beta$가 양수이면서 $0$으로 갈 때 해는 어떻게 되는가? $\beta = 0$이면 고전적 해가 있는가?
4. $\beta = -1/R$이면 고전적 해가 하나뿐인가?
:::

:::solution
**1.** $u(x) = \dfrac{\lVert x \rVert^2}{2n} + c$로 놓으면 $\operatorname{lap} u = 1$이다. 경계에서 바깥쪽 단위법벡터는 $x/R$이므로 $\partial_\nu u = R/n$이고, 조건은 $\dfrac Rn + \beta\Bigl(\dfrac{R^2}{2n} + c\Bigr) = 0$이다. 따라서
$$
u(x) = \frac{\lVert x \rVert^2 - R^2}{2n} - \frac{R}{n\beta}
$$
가 해이다. $B(0, R)$는 연결이고 $\beta > 0$이므로 [[boundary-value-problems-for-the-laplacian|경계 조건의 종류와 유일성]]의 (4)에 의해 고전적 해는 많아야 하나이다. 그래서 해는 이것뿐이다.

**2.** $\dfrac{R}{n\beta} \to 0$이므로 $u$는 $\dfrac{\lVert x \rVert^2 - R^2}{2n}$으로 간다. 차가 $x$에 따르지 않는 상수이므로 $C(0, R)$에서 고르게 간다. 이것은 경계에서 $0$인 디리클레 문제의 해이다.

**3.** $-\dfrac{R}{n\beta} \to -\infty$이므로 해는 모든 점에서 한없이 작아진다. $\beta = 0$이면 $g = 0$인 노이만 문제이다. 고전적 해가 있다면 경계 조건의 종류와 유일성의 (2)에 의해 $\int_{B(0,R)} 1 = 0$이어야 하는데 왼쪽은 양수이다. 그러므로 해가 없다. 안에서 생기거나 없어지는 양이 있는데 경계로 드나들 길이 막혀 있는 셈이고, 해가 한없이 커지는 것은 그 길이 점점 좁아지는 모습이다.

**4.** 하나뿐이 아니다. 1의 식에 $\beta = -1/R$을 넣은
$$
u_0(x) = \frac{\lVert x \rVert^2 - R^2}{2n} + \frac{R^2}{n}
$$
이 해이다. 경계 조건의 종류와 유일성의 (5)에 의해 $cx_1$은 $f = 0$, $g = 0$인 문제의 해이므로, 모든 실수 $c$에서 $u_0 + cx_1$도 해이다. $n = 1$일 때도 그렇다.

해의 식 하나만 보면 $\beta = -1/R$에서 아무 일도 없는 것처럼 보인다. 방사형이 아닌 해까지 생각해야 유일성이 깨진 것이 보인다.
:::

:::exercise[오른쪽이 미지함수의 세제곱인 두 문제]
$\Omega \subseteq \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합이고 $\nu$는 바깥쪽 단위법벡터이다. 다음 두 문제의 해는 각각 $u = 0$뿐인가? 문제마다 어떤 방법을 쓸지 까닭과 함께 정하고 답하라. 한 문제에 쓴 방법이 다른 문제에서는 왜 막히는지도 적어라.

- (가) $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$이고, $\Omega$에서 $\operatorname{lap} u = u^3$, $\partial\Omega$에서 $\partial_\nu u = 0$이다.
- (나) $u : \overline{\Omega} \to \mathbb{R}$는 연속이고 $\Omega$에서 두 번 연속미분가능하며, $\Omega$에서 $\operatorname{lap} u = u^3$, $\partial\Omega$에서 $u = 0$이다.
:::

:::solution
두 문제 모두 해는 $0$뿐이다. 이 단원에서 유일성을 보인 방법은 둘이다. 하나는 그린 항등식에 $u$ 자신을 넣어 $0$ 이상인 것들의 적분이 $0$임을 보이는 것이고, 하나는 최댓값을 가지는 점의 둘레에서 구면 평균을 보는 것이다. 무엇을 알고 있는지로 고른다.

**(가)의 방법 고르기.** 경계에서 아는 것은 $\partial_\nu u$이고 $u$는 $C^1(\overline{\Omega})$에 든다. 이것은 그린의 첫째 항등식에 꼭 맞는 정보이다.

[[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (3)에 $v = u$를 넣는다. $\operatorname{lap} u = u^3$은 유계인 연속함수이므로 절대적분가능하고
$$
\begin{aligned}
&\int_\Omega \bigl(u^4 + \lVert \operatorname{grad} u \rVert^2\bigr) \\
&\quad = \int_{\partial\Omega} u\,\partial_\nu u\,d\sigma = 0
\end{aligned}
$$
이다. 피적분함수는 연속이고 $0$ 이상이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 $\Omega$에서 $u^4 = 0$이다. 따라서 $\overline{\Omega}$에서 $u = 0$이다. $\Omega$가 연결이 아니어도 된다.

**(나)의 방법 고르기.** $u$는 경계에서 연속이기만 하므로 $\partial_\nu u$가 있는지 모른다. 그린 항등식을 쓸 수 없다. 그 대신 경계에서 $u$의 값을 안다. 그래서 최댓값이 어디에 있는지를 본다.

$u$가 양의 값을 가진다고 하자. 콤팩트 집합 $\overline{\Omega}$에서 $u$는 최댓값 $A > 0$을 어떤 점 $p$에서 가진다. 경계에서 $u = 0$이므로 $p \in \Omega$이다. $u$는 연속이므로 $C(p, R) \subseteq \Omega$이고 $C(p, R)$에서 $u > 0$인 $R > 0$이 있다. 거기서 $\operatorname{lap} u = u^3 > 0$이므로 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (2)에 의해 $0 < r \le R$에서
$$
M_{u,p}'(r) = \frac{1}{n\kappa_nr^{n-1}}\int_{B(p, r)} u^3 > 0
$$
이다. 따라서 $M_{u,p}(R) > M_{u,p}(0) = u(p) = A$이다. 그런데 $u \le A$이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (1)의 (ii)에 의해 $M_{u,p}(R) \le A$이다. 모순이다. 그러므로 $u \le 0$이다. $-u$도 (나)의 조건을 만족하므로 $-u \le 0$이고, $u = 0$이다.

**(가)에서 최댓값을 보면.** 최댓값을 가지는 점이 $\Omega$ 안에 있으면 위의 논법이 그대로 통한다. 그러나 (가)에서는 그 점이 경계에 있을 수 있다. 경계점에서는 그 점을 중심으로 하는 공이 $\Omega$에 들지 않고, $\partial_\nu u = 0$이 최댓값과 어긋난다는 것을 여기까지 배운 것만으로는 말할 수 없다.

**다른 방법.** [[boundary-value-problems-for-the-laplacian|경계 조건의 종류와 유일성]]의 정리들은 오른쪽이 주어진 함수 $f$인 방정식에 대한 것이다. 이 문제에서는 오른쪽이 $u$에 따라 바뀌므로 그대로 인용할 수 없다. $\Omega$의 모양을 모르니 방사형 해를 찾는 것도 소용이 없고, 해를 몇 개 찾는다고 해서 그것뿐이라는 것이 나오지도 않는다.

오른쪽이 $-u^3$이면 두 논법이 모두 깨진다. (가)에서는 적분할 함수가 $\lVert \operatorname{grad} u \rVert^2 - u^4$이 되고, (나)에서는 최댓값의 점 둘레에서 구면 평균이 줄어들어 모순이 나오지 않는다.
:::

:::exercise[구간이 한 점으로 몰려드는 열린집합의 얇은 층]
$\Omega \subseteq \mathbb{R}$를
$$
\Omega = \bigcup_{k=1}^\infty \Bigl(\frac{1}{2k}, \frac{1}{2k - 1}\Bigr)
$$
로 정하고, $s > 0$에 대하여 $L(s)$를 $\{x \in \Omega : \operatorname{dist}(x, \partial\Omega) < s\}$ 위의 $1$의 적분이라 하자.

1. $\partial\Omega$를 구하고, [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 정의의 조건이 깨지는 경계점을 모두 찾아라.
2. 모든 $s > 0$에서 $L(s) \ge \dfrac{\sqrt s}{2(1 + 2\sqrt s)}$임을 보여라.
3. [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (6)에서 경계가 매끄럽다는 가정을 뺄 수 없음을 설명하라.
:::

:::solution
**1.** 구간들은 서로소이고 이웃한 구간의 끝점도 서로 다르다. 경계는 모든 끝점과 그것이 모여드는 점 $0$이다. 곧
$$
\partial\Omega = \{0\} \cup \Bigl\{\frac1j : j \in \mathbb{N}\Bigr\}
$$
이다.

$p = \frac{1}{2k}$의 충분히 작은 둘레에서 $\Omega$는 $p$의 오른쪽이므로 $g(x) = x - p$가 정의의 조건을 만족한다. $p = \frac{1}{2k-1}$에서는 왼쪽이므로 $g(x) = p - x$이면 된다.

$p = 0$에서는 깨진다. $0$의 둘레 $W$와 $g$가 정의에서처럼 있다고 하자. $0 \notin \Omega$이므로 $g(0) \le 0$이고, $0$으로 가는 $\Omega$의 점들에서 $g > 0$이므로 $g(0) \ge 0$이다. 그래서 $g(0) = 0$이다. $g'(0) \ne 0$이고 $g'$이 연속이므로 $0$의 작은 둘레에서 $g$는 순증가하거나 순감소하고, $0$의 오른쪽에서 부호가 바뀌지 않는다. 그러나 $0$의 오른쪽에는 $\Omega$의 점도, $\Omega$에 들지 않는 점 $\frac1j$도 얼마든지 가까이 있다. 모순이다. 따라서 조건이 깨지는 점은 $0$ 하나이다.

**2.** $k$번째 구간의 길이는 $\ell_k = \dfrac{1}{2k(2k - 1)}$이다. 이 구간의 두 끝점이 $\partial\Omega$에 들므로, $\ell_k \le 2s$이면 가운데 점 하나를 빼고 구간의 모든 점에서 $\operatorname{dist}(x, \partial\Omega) < s$이다. 이때 이 구간은 $L(s)$에 $\ell_k$만큼 들어간다.

$K$를 $K \ge \dfrac{1}{2\sqrt s}$인 가장 작은 자연수라 하자. $k \ge K$이면 $k \ge 1$에서 $2k - 1 \ge k$이므로
$$
2k(2k - 1) \ge 2k^2 \ge \frac{1}{2s}
$$
이고, $\ell_k \le 2s$이다. 따라서 모든 $N \ge K$에서
$$
\begin{aligned}
L(s) &\ge \sum_{k=K}^N \frac{1}{2k(2k - 1)} \\
&\ge \sum_{k=K}^N \frac{1}{4k(k + 1)} \\
&= \frac14\Bigl(\frac1K - \frac1{N + 1}\Bigr)
\end{aligned}
$$
이다. 첫째 부등식은 유한 개의 서로소인 열린집합 위의 적분을 더한 것이 전체 적분을 넘지 않는다는 것이다([[integral-on-an-open-set|열린집합 위의 적분]]의 (5)). $N \to \infty$로 보내면 $L(s) \ge \dfrac{1}{4K}$이다. $K$는 가장 작은 것이므로 $K < 1 + \dfrac{1}{2\sqrt s}$이고
$$
L(s) \ge \frac{1}{4\bigl(1 + \frac{1}{2\sqrt s}\bigr)} = \frac{\sqrt s}{2(1 + 2\sqrt s)}
$$
이다.

**3.** 2에서 $s \to 0$일 때
$$
\frac{L(s)}{s} \ge \frac{1}{2\sqrt s\,(1 + 2\sqrt s)} \to \infty
$$
이다. 따라서 $0 < s \le s_0$인 모든 $s$에서 $L(s) \le Cs$가 되는 $C$와 $s_0$은 없다. $\Omega$는 유계 열린집합이고 단 한 점에서만 경계가 매끄럽지 않은데도 매끄러운 경계 위의 적분의 (6)의 결론이 거짓이다.

까닭은 경계의 점이 너무 많다는 데 있다. $n = 1$이면 경계가 매끄러운 유계 열린집합의 경계는 유한집합이고, 점 하나의 둘레에서 층이 차지하는 길이는 $s$를 넘지 않는다. 이 $\Omega$는 연결 성분도 무한히 많아서, 경계가 매끄러운 유계 열린집합의 (6)의 결론도 성립하지 않는다.
:::
