---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[가운데가 늘 비어 있는 파동묶음]
$n = 1$이고 $f(x) = xe^{-x^2/2}$이다. $z = 1 + it$로 쓰고 $z^{-1/2}$은 실수부가 양수인 제곱근, $z^{-3/2} = z^{-1}z^{-1/2}$으로 둔다.

1. $f$가 가우스 함수의 도함수라는 것을 써서 $U_0(t)Jf$를 식으로 적어라.
2. 확률밀도가 $0$인 자리와 가장 큰 자리를 시각마다 구하라.
3. $f$를 노름이 $1$이 되게 나눈 상태에서 위치와 운동량의 분산을 시각마다 구하라. 불확정성 부등식의 하한 $\frac14$과 견주어라.
:::

:::solution
**1.** $g(x) = e^{-x^2/2}$이면 $f = -g'$이다. [[gaussian-wave-packets|가우스 파동묶음의 퍼짐]]의 (1)을 $s = 1$, $p = 0$에 쓰고 상수 $\pi^{1/4}$을 곱하면 $U_0(t)Jg = Jv(\cdot, t)$, $v = z^{-1/2}e^{-x^2/(2z)}$이다. [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (4)의 (ii)에 의해 $\mathsf{D}_1$은 $U_0(t)$와 순서를 바꿀 수 있으므로
$$
\begin{aligned}
U_0(t)Jf &= -\mathsf{D}_1U_0(t)Jg \\
&= J(-\partial_1v)(\cdot, t)
\end{aligned}
$$
이다. 따라서 해는
$$
u(x, t) = x\,z^{-3/2}\,e^{-x^2/(2z)}
$$
이다.

**2.** $\operatorname{Re}\frac1z = \frac{1}{1 + t^2}$이므로
$$
|u|^2 = \frac{x^2}{(1 + t^2)^{3/2}}\,e^{-x^2/(1 + t^2)}
$$
이다. $0$인 자리는 늘 $x = 0$뿐이다. $ye^{-y/(1 + t^2)}$은 $y = 1 + t^2$에서 가장 크므로 봉우리는 $x = \pm\sqrt{1 + t^2}$에 있다. 퍼지면서 두 봉우리가 멀어지지만 가운데는 채워지지 않는다.

**3.** [[gaussian-integral-examples|가우스 적분으로 구하는 적분]]의 (1)에서 $\int e^{-x^2} = \sqrt\pi$이고, 부분적분하면 $\int x^2e^{-x^2} = \frac{\sqrt\pi}{2}$, $\int x^4e^{-x^2} = \frac{3\sqrt\pi}{4}$이다. 확률밀도가 짝함수이므로 위치의 평균은 $0$이고, $x = \sqrt{1 + t^2}\,y$로 바꾸면 분산은
$$
\frac{\int y^4e^{-y^2}dy}{\int y^2e^{-y^2}dy}\,(1 + t^2) = \frac32(1 + t^2)
$$
이다. [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]의 (3)에 따르면 이것은 $\mathsf{V}_x + 2t\,\mathsf{C} + t^2\,\mathsf{V}_p$이므로 $\mathsf{V}_x = \mathsf{V}_p = \frac32$, $\mathsf{C} = 0$이다. 운동량의 분산은 늘 $\frac32$이다. 곱은 $\frac94(1 + t^2)$으로 하한의 아홉 배 이상이다. 가우스 함수가 아닌 상태는 시각 $0$에도 하한에서 떨어져 있다.
:::

:::exercise[두 틈을 지난 입자]
$n = 1$, $a > 0$, $\chi \in \mathbb{R}$이고 $g(x) = e^{-x^2/2}$이다. 처음 상태가
$$
f(x) = g(x - a) + e^{i\chi}g(x + a)
$$
인 자유 입자를 생각하자. $L = 1 + t^2$으로 쓴다.

1. 시각 $t$의 확률밀도를 실수의 식으로 적어라.
2. $t > 0$일 때 줄무늬의 간격을 구하라. 시간이 오래 지나면 간격은 $t$와 $a$에 어떻게 따르는가?
3. $\chi = 0$과 $\chi = \pi$의 확률밀도를 시각 $0$과 오랜 뒤에 견주어라. $a$는 크다고 하자.
4. 입자가 어느 틈을 지났는지 알 수 있어서 두 확률밀도를 그냥 더해야 한다면 무엇이 달라지는가?
:::

:::solution
**1.** $z = 1 + it$라 하면 $g$에서 출발한 해는 [[gaussian-wave-packets|가우스 파동묶음의 퍼짐]]의 (1)에 의해 $v = z^{-1/2}e^{-x^2/(2z)}$이다. 자유 방정식은 평행이동과 겹침을 허용하므로 해는 $v(x - a, t) + e^{i\chi}v(x + a, t)$이다. $\frac1z = \frac{1 - it}{L}$이므로
$$
\begin{aligned}
&v(x - a, t)\,\overline{v(x + a, t)} \\
&\ = L^{-1/2}e^{-(x^2 + a^2)/L}\,e^{-2iaxt/L}
\end{aligned}
$$
이다. $(x - a)^2 - (x + a)^2 = -4ax$를 썼다. 따라서 확률밀도는
$$
\begin{aligned}
&L^{-1/2}\Bigl(e^{-(x - a)^2/L} + e^{-(x + a)^2/L} \\
&\quad + 2e^{-(x^2 + a^2)/L}\cos\Bigl(\frac{2axt}{L} + \chi\Bigr)\Bigr)
\end{aligned}
$$
이다.

**2.** 코사인의 한 주기가 줄무늬의 간격이므로
$$
\frac{\pi L}{at} = \frac{\pi(1 + t^2)}{at}
$$
이다. $t$가 크면 $\frac{\pi t}{a}$에 가깝다. 두 틈의 거리 $2a$가 멀수록 무늬는 촘촘하고, 시간에 비례하여 벌어진다.

**3.** 시각 $0$에는 코사인의 항이 $2e^{-x^2 - a^2}\cos\chi$이다. $a$가 크면 이것은 $2e^{-a^2}$ 이하로 아주 작아서 두 확률밀도를 가리기 어렵다. 오랜 뒤에는 $L$이 $a^2$보다 훨씬 커서 $|x|$가 $\sqrt L$쯤인 곳까지 세 항의 크기가 비슷하다. $x = 0$에서 확률밀도는
$$
2L^{-1/2}e^{-a^2/L}(1 + \cos\chi)
$$
이므로 $\chi = 0$이면 가장 밝은 줄이 오고 $\chi = \pi$이면 $0$이다. 처음에는 거의 보이지 않던 위상의 차이가 나중의 밝고 어두운 자리를 뒤바꾼다. 더욱이 $\chi$와 $-\chi$는 시각 $0$의 확률밀도가 똑같은데, $\sin\chi \ne 0$이면 나중의 줄무늬가 서로 반대쪽으로 밀려 있다. 처음의 확률밀도만으로 나중의 확률밀도를 정할 수 없다.

**4.** 코사인의 항이 없어진다. 남는 것은 퍼진 봉우리 둘의 합이고 줄무늬가 없다. $\chi$도 결과에 나타나지 않는다. 줄무늬는 확률이 아니라 진폭을 더할 때에만 생긴다.
:::

:::exercise[식을 구하지 않고 답하기]
$n = 1$이고 $f(x) = \sqrt{\frac32}\max(1 - |x|, 0)$, $u = Jf$이다. $U_0(t)u$를 식으로 적기는 어렵다. 이 단원의 어느 도구를 쓸지 고른 뒤 답하라.

1. 시각 $t$의 위치의 평균과 분산은 얼마인가?
2. 시각 $t \ne 0$에 해의 절댓값은 얼마를 넘지 못하는가?
3. 시각 $1$에 $|x| > 100$인 곳에서 입자를 찾을 확률은 $0$인가? 그 확률을 위에서 눌러라.
4. 시각 $t$에 $x > 0$에 있을 확률은 얼마인가?
5. $U_0(t)u$가 $t$에 대하여 $\mathbf{L}^2$의 노름으로 미분가능한 시각이 있는가?
6. 힘 $F$를 고르게 받으면 1의 답은 어떻게 바뀌는가?
:::

:::solution
먼저 $\int f^2 = 3\int_0^1(1 - x)^2dx = 1$이므로 $\lVert u \rVert = 1$이다.

**1.** [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]의 (3)을 쓴다. $[-1, 0]$과 $[0, 1]$에서 부분적분하면 $\mathsf{D}_1u$는 $0 < |x| < 1$에서 크기가 $\sqrt{\frac32}$이고 그 밖에서 $0$인 함수가 준다. 그래서
$$
\begin{gathered}
\mathsf{V}_x = 3\int_0^1x^2(1 - x)^2dx = \frac{1}{10}, \\
\mathsf{V}_p = \lVert \mathsf{D}_1u \rVert^2 = 3
\end{gathered}
$$
이다. $f$는 실수값이고 짝함수이므로 두 평균은 $0$이다. $\langle xu, -i\mathsf{D}_1u \rangle$는 순허수이므로 $\mathsf{C} = 0$이다. 평균은 늘 $0$, 분산은 $\frac{1}{10} + 3t^2$이다.

**2.** [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (3)을 쓴다. $\int f = \sqrt{\frac32}$이므로 $(2\pi|t|)^{-1/2}\sqrt{\frac32}$을 넘지 못한다.

**3.** 같은 항목의 (5)에 의해 $0$이 아니다. 해를 주는 연속함수를 $q$라 하면 $|x| > 100$에서 $1 \le \frac{x^2}{10^4}$이므로 1에서
$$
\int_{|x| > 100}|q|^2 \le \frac{1}{10^4}\int x^2|q|^2 = \frac{3.1}{10^4}
$$
이다.

**4.** $\frac12$이다. $U_0(t)$는 짝함수 $e^{-2\pi^2it\xi^2}$을 곱하는 푸리에 곱셈 작용소이고, [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (1)에서 뒤집기 $R$는 $\mathbf{F}$와 순서를 바꿀 수 있다. 그래서 $RU_0(t)u = U_0(t)Ru = U_0(t)u$이고, 확률밀도는 늘 좌우로 대칭이다.

**5.** 없다. [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (1)에서 생성작용소의 정의역은 $\mathbf{H}^2$이다. 시각 $t$에 미분가능하면 그때 $U_0(t)u \in \mathbf{H}^2$이고, 같은 항목의 (5)에 의해 $u \in \mathbf{H}^2$이다. 그런데 부분적분하면
$$
\mathsf{F}f(\xi) = \sqrt{\tfrac32}\,\frac{\sin^2(\pi\xi)}{\pi^2\xi^2}
$$
이어서 $\xi^2\mathsf{F}f$는 제곱적분가능하지 않다. 이것은 $u \notin \mathbf{H}^2$이라는 말이다.

**6.** [[particle-in-a-uniform-field|고른 힘을 받는 입자]]의 (2)에 의해 평균은 $\frac12Ft^2$이 되고 분산은 그대로이다.
:::

:::exercise[처음에 얼마나 빨리 달라지는가]
1. $0 \le s \le 2$이고 $u \in \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$이면 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\lVert U_0(t)u - u \rVert \\
   &\ \le 2^{1 - s}|t|^{s/2}\,\bigl\lVert (2\pi\lVert \xi \rVert)^s\mathbf{F}u \bigr\rVert
   \end{aligned}
   $$
   임을 보여라($s = 0$이면 $0^0 = 1$로 둔다).
2. $n = 1$이고 $f$가 $[0, 1]$에서 $1$, 그 밖에서 $0$이라 하자. $0 < t \le \frac{1}{4\pi}$이면
   $$
   \begin{aligned}
   \tfrac14t^{1/4} &\le \lVert U_0(t)Jf - Jf \rVert \\
   &\le 2t^{1/4}
   \end{aligned}
   $$
   임을 보여라.
3. 2의 결과에서 $s > \frac12$이면 $Jf \notin \mathbf{H}^s(\mathbb{R}; \mathbb{C})$임을 이끌어 내어라.
:::

:::solution
**1.** 실수 $\vartheta$에 대하여 $|e^{-i\vartheta} - 1|$은 $2$ 이하이고 $|\vartheta|$ 이하이다. $0 \le \frac s2 \le 1$이므로
$$
|e^{-i\vartheta} - 1| \le 2^{1 - s/2}|\vartheta|^{s/2}
$$
이다. $\vartheta = 2\pi^2t\lVert \xi \rVert^2 = \frac t2(2\pi\lVert \xi \rVert)^2$을 넣으면 오른쪽은 $2^{1 - s}|t|^{s/2}(2\pi\lVert \xi \rVert)^s$이다. $\mathbf{F}(U_0(t)u - u)$는 $\mathbf{F}u$에 $e^{-i\vartheta} - 1$을 곱한 것이고 $\mathbf{F}$는 노름을 보존하므로, [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (2)의 (iii)에서 구하는 부등식을 얻는다.

**2.** $|\mathsf{F}f(\xi)|^2 = \frac{\sin^2(\pi\xi)}{\pi^2\xi^2}$이고 $|e^{-i\vartheta} - 1|^2 = 4\sin^2\frac\vartheta2$이므로
$$
\begin{aligned}
Q &= \lVert U_0(t)Jf - Jf \rVert^2 \\
&= \int_{\mathbb{R}}4\sin^2(\pi^2t\xi^2)\,\frac{\sin^2(\pi\xi)}{\pi^2\xi^2}\,d\xi
\end{aligned}
$$
이다.

위쪽. $\sin^2(\pi\xi) \le 1$로 누르고 $\xi = t^{-1/2}\eta$로 바꾼다. $\sin^2(\pi^2\eta^2)$은 $\pi^4\eta^4$ 이하이고 $1$ 이하이므로 $|\eta| = \frac1\pi$에서 나누면
$$
\begin{aligned}
Q &\le 8\sqrt t\,\Bigl(\int_0^{1/\pi}\pi^2\eta^2\,d\eta \\
&\qquad + \int_{1/\pi}^\infty\frac{d\eta}{\pi^2\eta^2}\Bigr) \\
&= 8\sqrt t\,\Bigl(\frac{1}{3\pi} + \frac1\pi\Bigr) = \frac{32}{3\pi}\sqrt t
\end{aligned}
$$
이다. $\frac{32}{3\pi} < 4$이므로 오른쪽 부등식이 나온다.

아래쪽. $b = (4\pi t)^{-1/2}$으로 두면 $b \ge 1$이다. $b \le \xi \le \sqrt3\,b$이면 $\frac\pi4 \le \pi^2t\xi^2 \le \frac{3\pi}{4}$이므로 $4\sin^2(\pi^2t\xi^2) \ge 2$이다. $-\xi$에서도 같으므로
$$
Q \ge \frac{4}{3\pi^2b^2}\int_b^{\sqrt3b}\sin^2(\pi\xi)\,d\xi
$$
이다. 이 적분은 $\frac{(\sqrt3 - 1)b}{2} - \frac{1}{2\pi}$ 이상이다. $b \ge 1$이면 $\frac{1}{2\pi} < 0.16 < 0.18 < \frac{(\sqrt3 - 1)b}{4}$이므로 적분은 $\frac{(\sqrt3 - 1)b}{4}$ 이상이고
$$
\begin{aligned}
Q &\ge \frac{\sqrt3 - 1}{3\pi^2b} = \frac{2(\sqrt3 - 1)}{3\pi^{3/2}}\sqrt t \\
&\ge \frac{1}{16}\sqrt t
\end{aligned}
$$
이다. 가운데의 상수는 약 $0.0876$이다.

**3.** $Jf \in \mathbf{H}^s$이고 $s > \frac12$이라 하자. $s > 2$이면 $\mathbf{H}^2$에도 들므로 $s \le 2$로 잡아도 된다. 그러면 1에 의해 $\lVert U_0(t)Jf - Jf \rVert \le Ct^{s/2}$인 상수 $C$가 있고, 2의 왼쪽과 합치면 $\frac14 \le Ct^{s/2 - 1/4}$이다. $\frac s2 > \frac14$이므로 $t \to 0$에서 오른쪽이 $0$으로 가서 모순이다. 처음에 달라지는 빠르기가 상태의 매끄러움을 잰다.
:::

:::exercise[같은 분포에서 출발한 두 입자]
$n = 1$이고
$$
f(x) = \pi^{-1/4}e^{-x^2/2 - ix^4/4}
$$
이다.

1. $f$와 $\overline f$에서 출발한 두 자유 입자는 시각 $0$에 위치의 확률밀도도 같고 운동량의 확률밀도도 같음을 보여라. 운동량의 확률밀도는 $\frac{1}{2\pi}|\mathsf{F}f(\frac{k}{2\pi})|^2$이다.
2. 두 입자의 위치의 분산을 시각 $t$의 식으로 구하라. 시각 $0.3$의 값을 견주어라.
3. 위치와 운동량의 분포를 모두 알면 상태를 안다고 말할 수 있는가? 둘을 가르는 양은 무엇인가?
:::

:::solution
**1.** 절댓값이 같으므로 위치의 확률밀도는 같다. $f$는 짝함수이므로 $\mathsf{F}f$도 짝함수이고 $\mathsf{F}\overline f(\xi) = \overline{\mathsf{F}f(-\xi)} = \overline{\mathsf{F}f(\xi)}$이다. 절댓값이 같으므로 운동량의 확률밀도도 같다.

**2.** $u = Jf$라 하자. $f' = -(x + ix^3)f$이고 $f$와 $f'$은 제곱적분가능하므로 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (iv)에 의해 $-i\mathsf{D}_1u$는 $(ix - x^3)f$가 준다. 확률밀도 $\pi^{-1/2}e^{-x^2}$에서 $x^2$, $x^4$, $x^6$의 평균은 부분적분으로 차례로 $\frac12$, $\frac34$, $\frac{15}{8}$이다. $f$가 짝함수이므로 위치와 운동량의 평균은 $0$이고
$$
\begin{aligned}
\mathsf{V}_x &= \frac12, \\
\mathsf{V}_p &= \frac12 + \frac{15}{8} = \frac{19}{8}, \\
\mathsf{C} &= \operatorname{Re}\langle xu, -i\mathsf{D}_1u \rangle = -\frac34
\end{aligned}
$$
이다. 마지막은 $x \cdot \overline{(ix - x^3)}$의 실수부가 $-x^4$이기 때문이다. $\overline f$에서는 $i$의 부호만 바뀌어 운동량 쪽의 함수가 $(ix + x^3)\overline f$이므로 $\mathsf{C} = \frac34$이고 나머지는 같다. [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]의 (3)에 의해 분산은
$$
\frac12 \mp \frac32t + \frac{19}{8}t^2
$$
이고 위의 부호가 $f$, 아래의 부호가 $\overline f$이다. 시각 $0.3$에 $0.264$와 $1.164$이다. 한쪽은 모이는 중이고 다른 쪽은 퍼지는 중이다.

**3.** 말할 수 없다. 두 분포가 모두 같은데 나중의 분포가 다르므로 두 상태는 다르다. 둘을 가르는 것은 위치와 운동량이 함께 움직이는 정도를 재는 $\mathsf{C}$이다. $f$에서는 오른쪽에 있을수록 왼쪽으로 가는 경향이 있고, $\overline f$에서는 그 반대이다.
:::

:::exercise[고른 힘을 받는 입자가 끝내 가는 쪽]
$n = 1$이고 $F > 0$이다. $U_F$는 [[particle-in-a-uniform-field|고른 힘을 받는 입자]]의 군이고, $\mathbf{1}_B$는 집합 $B$에서 $1$, 그 밖에서 $0$인 함수이다.

1. 모든 $u \in \mathbf{L}^2(\mathbb{R}; \mathbb{C})$에서 $t \to \infty$일 때 $\lVert \mathbf{1}_{(0, \infty)}U_F(t)u \rVert$가 $\lVert u \rVert$로 수렴함을 보여라.
2. $F = 0$이면 이 결론이 거짓임을 예로 보여라.
3. 위치의 평균이 $\frac12Ft^2$의 크기로 커진다는 사실만으로 1을 증명할 수 있는가?
:::

:::solution
**1.** $U_F(t)u$는 $U_0(t)u$를 오른쪽으로 $\frac12Ft^2$만큼 밀고 절댓값이 $1$인 함수를 곱한 것이다. 그래서
$$
\begin{aligned}
&\lVert \mathbf{1}_{(0, \infty)}U_F(t)u \rVert \\
&\ = \lVert \mathbf{1}_{(-Ft^2/2, \infty)}U_0(t)u \rVert
\end{aligned}
$$
이다. 양수 $\rho$를 고정하자. $t \ge \frac{2\rho}{F}$이면 $\frac12Ft^2 \ge \rho t$이므로 오른쪽은 $\lVert \mathbf{1}_{(-\rho t, \infty)}U_0(t)u \rVert$ 이상이다. [[large-time-profile-of-a-free-particle|오랜 뒤의 자유 입자]]의 (3)을 $G = (-\rho, \infty)$에 쓰면 이것은 $t \to \infty$일 때
$$
\lVert \mathbf{1}_{(-\rho/(2\pi), \infty)}\mathbf{F}u \rVert
$$
로 수렴한다. 여기서 $\rho$를 키우면 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (7)의 (v)에 의해 $\lVert \mathbf{F}u \rVert = \lVert u \rVert$로 간다. 처음의 노름은 늘 $\lVert u \rVert$ 이하이므로 극한은 $\lVert u \rVert$이다.

**2.** $u$가 $e^{-x^2/2}$이 주는 원소이면 $U_0(t)u$의 확률밀도는 늘 짝함수이므로 $\lVert \mathbf{1}_{(0, \infty)}U_0(t)u \rVert = \frac{1}{\sqrt2}\lVert u \rVert$이다.

**3.** 그것만으로는 안 된다. 첫째, 위치의 평균은 $xu$가 $\mathbf{L}^2$에 있고 $\mathsf{D}_1u$가 있을 때에만 이야기할 수 있는데, 1은 모든 $u$에 대한 말이다. 둘째, 평균이 커져도 흩어짐이 같은 크기로 커지면 왼쪽에 남는 몫이 있을 수 있다. 평균과 분산이 있는 $u$에서는 [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]의 (3)에 의해 표준편차가 $t$의 상수배 이하로 커지고 평균은 $t^2$의 크기로 커지므로, 둘을 함께 쓰면 그런 $u$에서는 증명이 된다.
:::
