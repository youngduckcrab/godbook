---
title: 스토크스 정리의 예
title_en: Examples of Stokes' Theorem
aliases: [극좌표 그래프의 넓이, 3-입방체의 스토크스 정리 계산, 뫼비우스 띠 모양의 입방체, area in polar coordinates, Möbius band as a cube]
kind: proposition
field: real-analysis
msc: ["58C35", "26B20"]
level: undergrad
summary: "스토크스 정리의 양쪽을 계산하는 네 가지 예. 극좌표의 그래프로 둘러싸인 집합의 넓이를 둘레의 적분으로 구하고, 3차원 공간의 3-입방체와 4차원 공간의 2-입방체에서 면마다 적분을 계산한다. 뫼비우스 띠 모양의 2-입방체에서는 맞붙은 두 변이 지워지지 않고 같은 부호로 더해진다는 것을 보인다."
requires: [cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, boundary-of-a-cube, exterior-derivative, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, rules-for-k-times-continuously-differentiable-maps, stokes-theorem, periodicity-of-trigonometric-functions, integrals-over-cubes-and-known-integrals, reparametrization-of-a-cube, differential-form-examples, angle-form-is-not-exact, pullback-commutes-with-exterior-derivative, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Boundaries 절의 두 예, tex/diffgeo/stokes.tex:343–426"
    checked: original
    note: "평면의 2-cell 의 네 변에 붙는 부호와, 극좌표로 매개한 단위 원판에서 두 변이 적분할 때 지워지고 하나가 상수 함수로 퇴화한다는 것을 그림으로 설명한다. (1)은 반지름이 각에 따라 바뀌는 경우이고, (4)는 맞붙은 두 변이 지워지지 않는 경우이다."
  - ref: hulak-stokes-singular-cubes
    loc: "2.4절 The Main Theorem, Theorem 2.8 (p.7) 뒤의 문단 (p.8)"
    checked: original
    note: "원환을 극좌표로 매개하고 1-형식 (x dy − y dx)/2 로 양쪽을 계산해 넓이 3π 를 얻는다. (1)은 같은 1-형식을 쓴다. 각이 0 인 변과 1 인 변이 주기성 때문에 지워진다고 적는데, 반례 '지워지는 변과 지워지지 않는 변'의 비틀지 않은 띠에서 지워지는 두 변이 이와 같다."
  - ref: guichard-calculus-online
    loc: "16.7 Surface Integrals, 유량을 설명하는 문단과 Figure 16.7.1"
    checked: original
    note: "법벡터가 모두 곡면의 같은 쪽을 향하도록 고를 수 없는 곡면의 예로 뫼비우스 띠를 든다. (4)는 그 띠 모양의 입방체 하나를 식으로 정해 그 경계 사슬을 계산한 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
입방체는 [[cube-in-rn|k-입방체]], 적분은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], 끝 면 $c_i^+$, 시작 면 $c_i^-$와 경계 $\partial c$는 [[boundary-of-a-cube|입방체의 경계]], 외미분은 [[exterior-derivative|외미분]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. $n \ge 2$일 때 $\mathbb{R}^n$ 위의 $1$-형식
$$
\lambda = \frac{1}{2}(x_1\,dx_2 - x_2\,dx_1)
$$
를 쓴다. $d\lambda = dx_1 \wedge dx_2$이다. 글자 $\lambda$는 이 항목에서만 쓰는 이름이다.

1. (극좌표의 그래프) $\alpha < \beta$이고 $\rho : \mathbb{R} \to \mathbb{R}$가 두 번 미분가능하고 이계 도함수가 연속이라 하자. $0 \le t_1 \le 1$, $\alpha \le t_2 \le \beta$에서 $c(t) = t_1\rho(t_2)(\cos t_2, \sin t_2)$라 하면
   $$
   \begin{aligned}
   \int_c dx_1 \wedge dx_2 &= \int_{\partial c} \lambda \\
   &= \int_{c_1^+} \lambda \\
   &= \frac{1}{2}\int_\alpha^\beta \rho(\theta)^2\,d\theta
   \end{aligned}
   $$
   이다. $\beta - \alpha \le 2\pi$이고 $(\alpha, \beta)$에서 $\rho > 0$이면 이 수는 $c$의 상의 넓이이다. 특히 $\rho(\theta) = 2 + \cos \theta$, $\alpha = 0$, $\beta = 2\pi$이면 $\frac{9\pi}{2}$이다.
2. ($\mathbb{R}^3$의 $3$-입방체) $0 \le t_1, t_2, t_3 \le 1$에서
   $$
   \begin{aligned}
   c(t) = (&t_1 + t_2t_3,\ t_2 - t_1^2, \\
   &t_3 + t_1t_2)
   \end{aligned}
   $$
   라 하고 $\omega = x_1\,dx_2 \wedge dx_3$이라 하자. $d\omega = dx_1 \wedge dx_2 \wedge dx_3$이고 $\int_c d\omega = \int_{\partial c} \omega = \frac{5}{6}$이다. 면 위의 적분은 다음과 같다.

   | $i$ | $\int_{c_i^+} \omega$ | $\int_{c_i^-} \omega$ | $\partial c$에서의 몫 |
   |---|---|---|---|
   | $1$ | $\frac{5}{4}$ | $\frac{1}{4}$ | $1$ |
   | $2$ | $-\frac{7}{6}$ | $-\frac{2}{3}$ | $\frac{1}{2}$ |
   | $3$ | $-\frac{17}{12}$ | $-\frac{3}{4}$ | $-\frac{2}{3}$ |

3. ($\mathbb{R}^4$의 $2$-입방체) $0 \le t_1, t_2 \le 1$에서 $c(t) = (t_1, t_2, t_1^2 - t_2^2, 2t_1t_2)$라 하고 $\omega = x_1\,dx_2 + x_3\,dx_4$라 하자. $d\omega = dx_1 \wedge dx_2 + dx_3 \wedge dx_4$이고 $\int_c d\omega = \int_{\partial c} \omega = \frac{11}{3}$이다.
4. (뫼비우스 띠 모양의 $2$-입방체) $0 \le t_1 \le 2\pi$, $-1 \le t_2 \le 1$에서
   $$
   \begin{aligned}
   M(t) = \Bigl(&\bigl(2 + t_2\cos\tfrac{t_1}{2}\bigr)\cos t_1, \\
   &\bigl(2 + t_2\cos\tfrac{t_1}{2}\bigr)\sin t_1, \\
   &t_2\sin\tfrac{t_1}{2}\Bigr)
   \end{aligned}
   $$
   로 정한 $\mathbb{R}^3$의 $2$-입방체 $M$을 생각하자.
   - (i) $-1 \le u \le 1$인 모든 $u$에서 $M((2\pi, u)) = M((0, -u))$이다. 곧 두 변 $M_1^+$와 $M_1^-$의 상은 같은 선분이고, $M_1^+$는 $M_1^-$를 뒤집은 것이다.
   - (ii) 사슬 $M_1^+ - M_1^-$는 빈 사슬이 아니라 $-2M_1^-$와 적분이 같다. $\partial M$은 $-2M_1^- - M_2^+ + M_2^-$와 적분이 같다. $\int_{M_1^-} dx_1 = 2$이므로 두 변의 몫은 지워지지 않고, $\partial M$과 $-M_2^+ + M_2^-$의 적분은 같지 않다.
   - (iii) (가장자리를 한 바퀴 도는 곡선) $M_2^+$의 끝점은 $M_2^-$의 시작점이고 $M_2^-$의 끝점은 $M_2^+$의 시작점이다. $W = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 > 0\}$ 위의 형식
     $$
     \vartheta_W = \frac{-x_2\,dx_1 + x_1\,dx_2}{x_1^2 + x_2^2}
     $$
     는 닫힌 형식이고 $M$의 상은 $W$에 포함되지만
     $$
     \begin{aligned}
     \int_{M_2^+} \vartheta_W &= 2\pi, \\
     \int_{M_2^-} \vartheta_W &= 2\pi, \\
     \int_{M_2^+ + M_2^-} \vartheta_W &= 4\pi
     \end{aligned}
     $$
     이다. 한편 $\int_{\partial M} \vartheta_W = \int_M d\vartheta_W = 0$이다. 따라서 가장자리를 한 바퀴 도는 사슬 $M_2^+ + M_2^-$는 $\partial M$의 어떤 실수배와도 적분이 같지 않다.
:::

:::english
On $\mathbb{R}^n$ with $n \ge 2$ let $\lambda = \frac{1}{2}(x_1\,dx_2 - x_2\,dx_1)$; then $d\lambda = dx_1 \wedge dx_2$.

1. (Graphs in polar coordinates) Let $\alpha < \beta$ and let $\rho : \mathbb{R} \to \mathbb{R}$ be twice differentiable with continuous second derivative. For $c(t) = t_1\rho(t_2)(\cos t_2, \sin t_2)$, $0 \le t_1 \le 1$, $\alpha \le t_2 \le \beta$, we have $\int_c dx_1 \wedge dx_2 = \int_{\partial c} \lambda = \int_{c_1^+} \lambda = \frac{1}{2}\int_\alpha^\beta \rho(\theta)^2\,d\theta$. If $\beta - \alpha \le 2\pi$ and $\rho > 0$ on $(\alpha, \beta)$, this is the area of the image of $c$. For $\rho(\theta) = 2 + \cos\theta$, $\alpha = 0$, $\beta = 2\pi$ it is $\frac{9\pi}{2}$.
2. (A $3$-cube in $\mathbb{R}^3$) For $c(t) = (t_1 + t_2t_3, t_2 - t_1^2, t_3 + t_1t_2)$, $0 \le t_1, t_2, t_3 \le 1$, and $\omega = x_1\,dx_2 \wedge dx_3$ we have $d\omega = dx_1 \wedge dx_2 \wedge dx_3$ and $\int_c d\omega = \int_{\partial c} \omega = \frac{5}{6}$. The integrals over the faces are those in the table.
3. (A $2$-cube in $\mathbb{R}^4$) For $c(t) = (t_1, t_2, t_1^2 - t_2^2, 2t_1t_2)$, $0 \le t_1, t_2 \le 1$, and $\omega = x_1\,dx_2 + x_3\,dx_4$ we have $d\omega = dx_1 \wedge dx_2 + dx_3 \wedge dx_4$ and $\int_c d\omega = \int_{\partial c} \omega = \frac{11}{3}$.
4. (A $2$-cube shaped like a Möbius band) Let $M$ be the displayed $2$-cube on $0 \le t_1 \le 2\pi$, $-1 \le t_2 \le 1$. (i) $M((2\pi, u)) = M((0, -u))$ for $-1 \le u \le 1$; so the sides $M_1^+$ and $M_1^-$ have the same segment as image, and $M_1^+$ is $M_1^-$ reversed. (ii) The chain $M_1^+ - M_1^-$ has the same integrals as $-2M_1^-$, not as the empty chain, and $\partial M$ has the same integrals as $-2M_1^- - M_2^+ + M_2^-$. Since $\int_{M_1^-} dx_1 = 2$, the two sides do not cancel, and $\partial M$ does not have the same integrals as $-M_2^+ + M_2^-$. (iii) (Once around the edge) $M_2^+$ ends where $M_2^-$ starts and $M_2^-$ ends where $M_2^+$ starts. The form $\vartheta_W$ on $W = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 > 0\}$ is closed and the image of $M$ is contained in $W$, but $\int_{M_2^+} \vartheta_W = \int_{M_2^-} \vartheta_W = 2\pi$ and $\int_{M_2^+ + M_2^-} \vartheta_W = 4\pi$, whereas $\int_{\partial M} \vartheta_W = \int_M d\vartheta_W = 0$. Hence the chain $M_2^+ + M_2^-$ going once around the edge does not have the same integrals as any real multiple of $\partial M$.
:::

## 직관

(1)의 넓이 공식은 작은 부채꼴의 넓이 $\frac{1}{2}\rho^2\,d\theta$를 더한 것으로 보입니다. 스토크스 정리로 보면 같은 식이 바깥 둘레 위의 $\lambda$의 적분으로 나옵니다. 원점에서 뻗는 반직선 위에서는 $\lambda$의 적분이 $0$이라, 곧은 두 변은 아무것도 내지 않습니다.

(2)와 (3)은 둥근 모양도 대칭도 없는 입방체에서 정리를 손으로 확인하는 예입니다. 면마다 적분은 제각각인데 부호를 붙여 더하면 안쪽의 적분과 같아집니다.

(4)는 부호가 어떻게 어긋날 수 있는지 보여 줍니다. 원환이나 원기둥 옆면에서는 맞붙은 두 변이 같은 매개변수로 겹쳐서, 반대 부호가 붙은 두 적분이 지워집니다. 종이 띠를 반 바퀴 비틀어 붙이면 두 변이 거꾸로 겹칩니다. 뒤집힌 변의 적분은 부호가 바뀌므로, 반대 부호가 붙은 두 적분이 이번에는 같은 부호로 더해집니다. 가장자리도 마찬가지입니다. 비틀린 띠의 가장자리는 한 줄로 이어진 곡선인데, 경계 사슬에서는 앞의 절반과 뒤의 절반에 반대 부호가 붙습니다. 그래서 가장자리를 한 바퀴 도는 적분은 이 사슬의 적분이 아닙니다.

## 증명

:::idea
면의 식을 하나씩 적어 적분한다. (4)는 반각 $t_1/2$의 코사인과 사인이 한 바퀴 뒤에 부호가 바뀌는 데서 나온다.
:::

:::hint
- (1)에서 $c_2^+$와 $c_2^-$의 도함수는 그 점과 나란한가?
- $\cos\frac{t_1}{2}$는 $t_1 = 0$과 $t_1 = 2\pi$에서 얼마인가?
:::

:::proof
**매끄러움.** $c$와 $M$의 식은 $\mathbb{R}^2$나 $\mathbb{R}^3$ 전체에서 좌표 함수와 코사인, 사인, $\rho$를 합성하고 곱하고 더한 것이므로 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)와 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 두 번 연속미분가능하다. 따라서 [[stokes-theorem|스토크스 정리]]의 (1)을 쓸 수 있다. $d\lambda = \frac{1}{2}(dx_1 \wedge dx_2 - dx_2 \wedge dx_1) = dx_1 \wedge dx_2$이다.

**1의 증명.** 첫 등호는 스토크스 정리이다. $c_1^-$는 상수 입방체이다. $c_2^+$와 $c_2^-$의 $se_1$에서의 값은 고정된 벡터 $v$의 $s$배이므로, $\lambda$의 피적분함수는
$$
\frac{1}{2}(sv_1 \cdot v_2 - sv_2 \cdot v_1) = 0
$$
이다. 계수가 $1$인 $c_1^+(\theta e_1) = \rho(\theta)(\cos\theta, \sin\theta)$만 남는다. 이 점을 $(y_1, y_2)$, 도함수를 $(y_1', y_2')$으로 쓰면
$$
\begin{aligned}
y_1' &= \rho'(\theta)\cos\theta - \rho(\theta)\sin\theta, \\
y_2' &= \rho'(\theta)\sin\theta + \rho(\theta)\cos\theta
\end{aligned}
$$
이고, $y_1y_2' - y_2y_1' = \rho(\theta)^2\bigl((\cos\theta)^2 + (\sin\theta)^2\bigr) = \rho(\theta)^2$이다.

$\beta - \alpha \le 2\pi$이고 $(\alpha, \beta)$에서 $\rho > 0$이라 하자. $\det\,[Dc(t)] = t_1\rho(t_2)^2$은 정의역의 내부에서 양수이다. 내부의 두 점 $t$, $t'$의 값이 같으면 노름을 견주어 $t_1\rho(t_2) = t_1'\rho(t_2') > 0$이고, 나누면 $\cos t_2 = \cos t_2'$, $\sin t_2 = \sin t_2'$이다. $|t_2 - t_2'| < 2\pi$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $t_2 = t_2'$이고, 따라서 $t_1 = t_1'$이다. [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (5)의 (ii)에 의해 $\int_c dx_1 \wedge dx_2$는 상의 넓이이다. $\rho(\theta) = 2 + \cos\theta$이면
$$
\begin{aligned}
&\frac{1}{2}\int_0^{2\pi} \bigl(4 + 4\cos\theta \\
&\qquad\qquad + (\cos\theta)^2\bigr)\,d\theta \\
&\quad = \frac{1}{2}(8\pi + 0 + \pi) = \frac{9\pi}{2}
\end{aligned}
$$
이다. $(\cos\theta)^2$의 원시함수로 $\frac{1}{2}(\theta + \sin\theta\cos\theta)$를 썼다.

**2의 증명.** $c$의 야코비 행렬의 행은 $(1, t_3, t_2)$, $(-2t_1, 1, 0)$, $(t_2, t_1, 1)$이고 행렬식은
$$
1 + 2t_1t_3 - 2t_1^2t_2 - t_2^2
$$
이다. 적분하면 $1 + \frac{1}{2} - \frac{1}{3} - \frac{1}{3} = \frac{5}{6}$이다. 면에서 $\omega$의 피적분함수는 첫째 성분에 둘째·셋째 성분의 $2 \times 2$ 행렬식을 곱한 것이다. $s \in [0, 1] \times [0, 1]$로 쓰면
$$
\begin{aligned}
c_1^+ &: (1 + s_1s_2) \cdot 1, \\
c_1^- &: s_1s_2 \cdot 1, \\
c_2^+ &: (s_1 + s_2)(-2s_1), \\
c_2^- &: s_1(-2s_1), \\
c_3^+ &: (s_1 + s_2)(-2s_1^2 - s_2), \\
c_3^- &: s_1(-2s_1^2 - s_2)
\end{aligned}
$$
이다. 적분하면 표의 값이고, $\partial c$에서의 몫은 $(-1)^{i-1}\bigl(\int_{c_i^+} \omega - \int_{c_i^-} \omega\bigr)$이다. 세 몫의 합은 $1 + \frac{1}{2} - \frac{2}{3} = \frac{5}{6}$이다.

**3의 증명.** 앞의 두 성분의 행렬식은 $1$이고, 뒤의 두 성분의 행은 $(2t_1, -2t_2)$, $(2t_2, 2t_1)$이라 행렬식이 $4(t_1^2 + t_2^2)$이다. 피적분함수는 $1 + 4(t_1^2 + t_2^2)$이고 적분은 $1 + \frac{8}{3} = \frac{11}{3}$이다. 네 변의 값은
$$
\begin{aligned}
c_1^+(se_1) &= (1, s, 1 - s^2, 2s), \\
c_1^-(se_1) &= (0, s, -s^2, 0), \\
c_2^+(se_1) &= (s, 1, s^2 - 1, 2s), \\
c_2^-(se_1) &= (s, 0, s^2, 0)
\end{aligned}
$$
이다. $\omega$의 적분은 차례로 $\int_0^1 (1 + 2(1 - s^2))\,ds = \frac{7}{3}$, $0$, $\int_0^1 2(s^2 - 1)\,ds = -\frac{4}{3}$, $0$이다. $\partial c = c_1^+ - c_1^- - c_2^+ + c_2^-$에서 $\frac{7}{3} + \frac{4}{3} = \frac{11}{3}$이다.

**4의 증명.** (i) $\cos 0 = 1$, $\sin 0 = 0$, $\cos\pi = -1$, $\sin\pi = 0$이므로 $M((0, u)) = (2 + u, 0, 0)$이고 $M((2\pi, u)) = (2 - u, 0, 0)$이다.

(ii) (i)에 의해 $M_1^+$는 $M_1^-$에 $ue_1$을 $-ue_1$로 보내는 뒤집기를 합성한 것이므로 [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (4)의 (iii)에 의해 $M_1^+$와 $-M_1^-$의 적분이 같다. $\partial M = M_1^+ - M_1^- - M_2^+ + M_2^-$에 넣는다. $\int_{M_1^-} dx_1 = \int_{-1}^1 1\,du = 2$이므로 $\int_{-2M_1^-} dx_1 = -4 \ne 0$이고, $\partial M$과 $-M_2^+ + M_2^-$의 $dx_1$의 적분은 $-4$만큼 다르다.

(iii) $M_2^+(te_1) = M((t, 1))$, $M_2^-(te_1) = M((t, -1))$이다. (i)에 의해 $M((2\pi, 1)) = M((0, -1))$이고 $M((2\pi, -1)) = M((0, 1))$이다. $\varphi(x) = (x_1, x_2)$로 정한 사상 $\varphi : W \to \mathbb{R}^2 - \{0\}$은 선형사상의 제한이라 두 번 연속미분가능하고, $\varphi$로 [[differential-form-examples|미분형식의 예]]의 (3)의 각 형식을 당긴 것이 $\vartheta_W$이다. 각 형식은 닫힌 형식이므로([[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (1)) [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (2)에 의해 $d\vartheta_W = 0$이다. $M(t)$의 앞의 두 성분은 $\varrho(\cos t_1, \sin t_1)$, $\varrho = 2 + t_2\cos\frac{t_1}{2} \ge 1$이므로 $M$의 상은 $W$에 포함된다. $M_2^+$와 $M_2^-$에서 $\varrho$는 $t$의 함수이고, 1의 증명의 계산과 같이 $\vartheta_W$의 피적분함수는 $\varrho^{-2} \cdot \varrho^2 = 1$이므로 적분은 둘 다 $2\pi$이다. $\int_{\partial M} \vartheta_W = 0$은 스토크스 정리이다. $m$이 실수이면 $\int_{m\,\partial M} \vartheta_W = 0 \ne 4\pi$이므로 마지막 문장이 나온다. $W$ 위의 형식에서 적분이 다르면 두 사슬의 적분은 같지 않다([[chain-of-cubes|입방체 사슬]]의 (5)).
:::

## 예시와 반례

:::example[극좌표의 그래프로 본 정사각형의 넓이]
$\rho(\theta) = (\cos\theta)^{-1}$을 $-\pi/4 \le \theta \le \pi/4$에서 쓰면 바깥 변은 세로 선분 $x_1 = 1$, $-1 \le x_2 \le 1$이고, 상은 세 꼭짓점이 $(0, 0)$, $(1, -1)$, $(1, 1)$인 삼각형입니다. (1)의 계산은 $\rho$가 $[\alpha, \beta]$를 포함하는 열린구간에서만 두 번 미분가능하고 이계 도함수가 연속이어도 그대로 됩니다. 바깥 변을 $(1, u)$로 다시 매기면 $\lambda$의 적분은 $\int_{-1}^1 \frac{1}{2}\,du = 1$이고, 삼각형의 넓이 $\frac{1}{2} \cdot 2 \cdot 1$과 같습니다. 이 삼각형을 원점 둘레로 직각씩 돌린 넷을 모으면 넓이가 $4$인 정사각형이 됩니다.
:::

:::counterexample[지워지는 변과 지워지지 않는 변]
비틀지 않은 띠 $N(t) = ((2 + t_2)\cos t_1, (2 + t_2)\sin t_1, 0)$($0 \le t_1 \le 2\pi$, $-1 \le t_2 \le 1$)에서는 $N((2\pi, u)) = N((0, u))$이므로 $N_1^+ = N_1^-$이고 두 변이 지워집니다. $\partial N$은 $-N_2^+ + N_2^-$와 적분이 같습니다. $M$에서는 두 변의 상이 같은 선분인데도 $dx_1$의 적분이 $-2$와 $2$라, $M_1^+ - M_1^-$의 적분이 $-4$입니다. 두 변의 상이 같다는 것만으로는 지워진다고 말할 수 없습니다.
:::

## 확인 질문

:::check[(4)에서 dx₁ 의 ∂M 위의 적분을 네 변에서 모두 더하면 얼마인가?]
$dx_1$은 닫힌 형식이므로 $0$이어야 합니다. 실제로 $\int_{M_1^+} dx_1 = -2$, $\int_{M_1^-} dx_1 = 2$이고, $M_2^+$는 $(3, 0, 0)$에서 $(1, 0, 0)$으로, $M_2^-$는 $(1, 0, 0)$에서 $(3, 0, 0)$으로 가므로 적분이 $-2$와 $2$입니다. 부호를 붙이면 $-2 - 2 + 2 + 2 = 0$입니다.
:::

:::check[(2)의 5/6 은 c 의 상의 부피인가?]
이 계산만으로는 말할 수 없습니다. $\int_c dx_1 \wedge dx_2 \wedge dx_3$은 행렬식을 부호가 붙은 채로 적분한 값입니다. 부피라고 하려면 $c$가 정의역의 내부에서 단사이고 행렬식이 거기서 $0$이 되지 않는다는 것을 따로 보여야 합니다. 실제로 행렬식은 $(t_1, t_2, t_3) = (1, 1, 0)$에서 $-2$이고 $(0, 0, 0)$에서 $1$이라 부호가 일정하지 않습니다.
:::
