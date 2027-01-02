---
title: 부드러운 공에 의한 산란
title_en: Scattering by a Sound-Soft Sphere
aliases: [부드러운 구의 산란, 공의 산란 단면적, 음향 연성 구, scattering by a sound-soft sphere, acoustically soft sphere]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "35J05", "76Q05"]
level: grad
summary: 평면파가 표면의 압력이 0 인 공에 부딪혀 퍼지는 파동을 급수로 적고, 먼 곳에서의 모양과 흩어지는 에너지의 양을 계수로 계산한다. 파장이 공보다 훨씬 길면 모든 방향으로 고르게 흩어지고 그 양이 공의 표면 넓이에 해당한다는 것을 오차와 함께 증명한다.
requires: [exterior-helmholtz-problem-for-a-ball, spherical-hankel-functions, plane-wave-expansion, legendre-polynomials, addition-theorem-for-spherical-harmonics, orthogonality-of-spherical-harmonics, spherical-mean-in-rn, surface-integral-on-a-smooth-boundary, far-field-pattern, radiation-condition, time-harmonic-waves, separation-for-the-helmholtz-equation, analyticity-of-helmholtz-solutions, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "4.1절 식 (4.11)–(4.12) p.10"
    checked: original
    note: "공의 바깥에서 경계값이 주어진 문제의 해를 구면조화함수의 급수로 적는다. 이 항목의 (1)은 경계값이 평면파의 −1 배일 때이다. 평면파의 계수를 넣은 (1)–(3)의 꼴, 낮은 진동수의 어림 (4), 표면의 미분 (5)와 그 증명은 이 사이트에서 썼다. 출처의 파수 s 는 이 사이트의 −ik 이다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[33.3]–[33.7] 식 (33.24) p.172, (33.37) p.173, (33.39)–(33.46) pp.174–175; [30.9] 식 (30.52) p.149"
    checked: original
    note: "양자역학의 단단한 공은 파동함수가 표면에서 0 이므로 이 항목의 부드러운 공과 같은 문제이다. 식 (33.39)의 위상 이동을 식 (33.24)에 넣으면 (3)이고, 식 (33.44)는 (4)의 극한 4πa² 를 어림으로 얻는다. 예시 '반지름이 1 인 공의 값'에서 말하는 2πa² 는 식 (33.46)의 어림과 같은 값이다. 앞쪽의 진폭 하나로 산란 단면적을 얻는 확인 질문은 [30.9]의 광학 정리와 같은 발상이다. 출처는 이 극한들을 어림의 기호로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $k > 0$, $a > 0$, $E = \{x \in \mathbb{R}^3 : \lVert x \rVert > a\}$, $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$이고 $d \in \mathbb{R}^3$은 $\lVert d \rVert = 1$인 벡터이다. $b_n$은 [[plane-wave-expansion|평면파의 르장드르 전개]]의 계수, $\mathsf{h}_n$은 [[spherical-hankel-functions|구면 한켈 함수]], $\operatorname{Leg}_n$은 [[legendre-polynomials|르장드르 다항식]]이다. $s = \langle \hat{x}, d \rangle$로 쓴다. 들어오는 파동은 평면파 $u^i(x) = e^{ik\langle x, d \rangle}$이다.

$\overline{E}$에서 연속이고 $E$에서 [[radiation-condition|방사하는 해]]이며 $r = a$에서 $u^i + u^s = 0$인 함수 $u^s$가 정확히 하나 있다. 이것이 [[time-harmonic-waves|부드러운 벽]]인 공 $\lVert x \rVert \le a$의 **산란파**이고 $u = u^i + u^s$는 **전체 파동**이다. $u^s$의 [[far-field-pattern|먼 곳에서의 모양]]을 $A$라 하고
$$
\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma
$$
를 **산란 단면적**(scattering cross section)이라 한다. 다음이 성립한다.

1. (**산란파**)
   $$
   \begin{aligned}
   u^s(x) &= -\sum_{n=0}^{\infty}(2n + 1)\,i^n\,\frac{b_n(ka)}{\mathsf{h}_n(ka)} \\
   &\qquad \cdot \mathsf{h}_n(kr)\operatorname{Leg}_n(s)
   \end{aligned}
   $$
   이다. 급수는 $\mathbb{R}^3 - \{0\}$의 콤팩트 집합마다 편도함수까지 고르게 수렴하고 그곳에서 해이다. 따라서 $u^s$와 모든 편도함수는 $\overline{E}$의 연속함수로 넓혀진다.
2. (**먼 곳에서의 모양**)
   $$
   \begin{aligned}
   A(\hat{x}) &= \frac ik\sum_{n=0}^{\infty}(2n + 1) \\
   &\qquad \cdot \frac{b_n(ka)}{\mathsf{h}_n(ka)}\operatorname{Leg}_n(s)
   \end{aligned}
   $$
   이고 급수는 고르게 절대수렴한다.
3. (**산란 단면적**)
   $$
   \Sigma_{\mathrm{sc}} = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)\Bigl|\frac{b_n(ka)}{\mathsf{h}_n(ka)}\Bigr|^2
   $$
   이다.
4. (**파장이 긴 때**) $t = ka$로 쓰면 모든 $\hat{x}$에서
   $$
   \begin{gathered}
   \Bigl|A(\hat{x}) + a\,\frac{\sin t}{t}\,e^{-it}\Bigr| \le a\,t^2e^{t^2}, \\
   0 \le \frac{\Sigma_{\mathrm{sc}}}{4\pi a^2} - \Bigl(\frac{\sin t}{t}\Bigr)^2 \le \frac{t^4}{3}\,e^{t^4}
   \end{gathered}
   $$
   이다. 따라서 $a$를 고정하고 $k \to 0+$이면 $A$는 상수 $-a$로 고르게 수렴하고 $\Sigma_{\mathrm{sc}} \to 4\pi a^2$이며, $t \to 0+$일 때 $\dfrac{\Sigma_{\mathrm{sc}}}{4\pi a^2} = 1 - \dfrac{t^2}{3} + O(t^4)$이다.
5. (**표면에서의 미분**) $r = a$에서
   $$
   \begin{aligned}
   \partial_ru &= -\frac{i}{ka^2}\sum_{n=0}^{\infty}\frac{(2n + 1)\,i^n}{\mathsf{h}_n(ka)} \\
   &\qquad \cdot \operatorname{Leg}_n(s)
   \end{aligned}
   $$
   이다.
:::

:::english
The space dimension is $3$. Let $k > 0$, $a > 0$, $E = \{x \in \mathbb{R}^3 : \lVert x \rVert > a\}$, $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$, and let $d \in \mathbb{R}^3$ with $\lVert d \rVert = 1$. Let $b_n$ be the coefficients of the Legendre expansion of a plane wave, $\mathsf{h}_n$ the spherical Hankel functions and $\operatorname{Leg}_n$ the Legendre polynomials, and write $s = \langle \hat{x}, d \rangle$. The incoming wave is $u^i(x) = e^{ik\langle x, d \rangle}$.

There is exactly one function $u^s$ that is continuous on $\overline{E}$, an outgoing solution in $E$, and satisfies $u^i + u^s = 0$ for $r = a$. It is the **scattered wave** of the sound-soft ball $\lVert x \rVert \le a$, and $u = u^i + u^s$ is the **total wave**. Let $A$ be the far field pattern of $u^s$. The **scattering cross section** is $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma$. The following hold.

1. (**Scattered wave**)
   $$
   \begin{aligned}
   u^s(x) &= -\sum_{n=0}^{\infty}(2n + 1)\,i^n\,\frac{b_n(ka)}{\mathsf{h}_n(ka)} \\
   &\qquad \cdot \mathsf{h}_n(kr)\operatorname{Leg}_n(s) .
   \end{aligned}
   $$
   The series converges with all derivatives uniformly on compact subsets of $\mathbb{R}^3 - \{0\}$ and is a solution there. Hence $u^s$ and all its partial derivatives extend continuously to $\overline{E}$.
2. (**Far field pattern**)
   $$
   \begin{aligned}
   A(\hat{x}) &= \frac ik\sum_{n=0}^{\infty}(2n + 1) \\
   &\qquad \cdot \frac{b_n(ka)}{\mathsf{h}_n(ka)}\operatorname{Leg}_n(s) ,
   \end{aligned}
   $$
   and the series converges absolutely and uniformly.
3. (**Scattering cross section**)
   $$
   \Sigma_{\mathrm{sc}} = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)\Bigl|\frac{b_n(ka)}{\mathsf{h}_n(ka)}\Bigr|^2 .
   $$
4. (**Long waves**) With $t = ka$, for all $\hat{x}$,
   $$
   \begin{gathered}
   \Bigl|A(\hat{x}) + a\,\frac{\sin t}{t}\,e^{-it}\Bigr| \le a\,t^2e^{t^2}, \\
   0 \le \frac{\Sigma_{\mathrm{sc}}}{4\pi a^2} - \Bigl(\frac{\sin t}{t}\Bigr)^2 \le \frac{t^4}{3}\,e^{t^4} .
   \end{gathered}
   $$
   Hence for fixed $a$ and $k \to 0+$, $A$ converges uniformly to the constant $-a$ and $\Sigma_{\mathrm{sc}} \to 4\pi a^2$, and $\dfrac{\Sigma_{\mathrm{sc}}}{4\pi a^2} = 1 - \dfrac{t^2}{3} + O(t^4)$ as $t \to 0+$.
5. (**Derivative on the surface**) For $r = a$,
   $$
   \begin{aligned}
   \partial_ru &= -\frac{i}{ka^2}\sum_{n=0}^{\infty}\frac{(2n + 1)\,i^n}{\mathsf{h}_n(ka)} \\
   &\qquad \cdot \operatorname{Leg}_n(s) .
   \end{aligned}
   $$
:::

## 직관

물속의 공기 방울처럼 압력을 버티지 못하는 공이 있다고 합시다. 지나가던 소리는 공의 표면에서 압력이 $0$이 되어야 합니다. 공은 들어온 파동을 표면에서 지우는 파동을 스스로 내보내는 셈이고, 그것이 산란파입니다.

평면파를 공의 중심에서 보면 차수마다의 무늬로 나뉩니다. 차수 $n$의 무늬는 중심에서 대략 $n/k$만큼 비켜 지나가는 파동의 몫입니다. 그 거리가 $a$보다 작으면 공에 부딪히고, 크면 그냥 지나갑니다. $b_n(ka)/\mathsf{h}_n(ka)$의 크기가 $n$이 $ka$를 넘으면 갑자기 작아지는 것이 그 말입니다.

파장이 공보다 훨씬 길면 공은 자기 둘레의 압력이 거의 같은 값으로 오르내리는 것만 느낍니다. 그래서 $n = 0$만 남고, 공은 모든 방향으로 똑같이 파동을 내보냅니다. 산란 단면적은 들어온 파동에서 공이 흩뜨리는 에너지를, 그만큼의 에너지가 지나가는 넓이로 나타낸 것입니다. 긴 파장에서 이 넓이는 공의 그림자의 넓이 $\pi a^2$의 네 배입니다. 파동은 공에 정면으로 부딪히지 않는 부분도 흩어집니다.

## 증명

:::idea
평면파의 표면에서의 값을 르장드르 급수로 펼쳐 공의 바깥 문제의 급수에 넣는다. 계수가 $n$의 거듭제곱보다 빨리 줄어들므로 급수는 표면을 넘어 안쪽까지 수렴한다. 파장이 길 때는 $n = 0$인 항을 정확히 계산하고 나머지를 모두 더해 어림한다.
:::

:::hint[1]
$\operatorname{Leg}_n(\langle \hat{x}, d \rangle)$는 $\hat{x}$의 함수로서 $n$차 구면조화함수이다. 그 제곱의 평균은 얼마인가?
:::

:::hint[2]
$b_0(t)/\mathsf{h}_0(t) = i\sin t\,e^{-it}$이다. (5)에서는 $b_n'\mathsf{h}_n - b_n\mathsf{h}_n'$의 허수부가 론스키안이다.
:::

:::proof
$t = ka$로 쓴다.

**(1).** 평면파의 르장드르 전개의 (3)에 의해 $r = a$에서
$$
\begin{aligned}
&-u^i(a\hat{x}) \\
&\ = -\sum_{n=0}^{\infty}(2n + 1)\,i^n\,b_n(t)\operatorname{Leg}_n(s)
\end{aligned}
$$
이고 급수는 고르게 수렴한다. [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (2)에 의해 $n$번째 항은 $n$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]의 복소수배이다. 고르게 수렴하므로 항마다 평균을 잡을 수 있고, 차수가 다른 구면조화함수는 직교하므로 이 항이 $-u^i(a\,\cdot)$의 성분 $g_n$이다. 덧셈 정리의 (1)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|\operatorname{Leg}_n(s)| \le 1$이고, 평면파의 르장드르 전개의 (2)에 의해 $|g_n| \le \frac{t^n}{n!}$이다. 그러므로 모든 $\rho > 1$에서 $\sum_n\rho^n\max|g_n| < \infty$이다. [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 (1)의 (i)에 의해 $u^s$는 정확히 하나 있고 적은 급수이며, (ii)를 모든 $\rho$에 쓰면 나머지가 나온다.

**(2).** 공의 바깥 문제의 (3)에 $g_n$을 넣으면 $n$번째 항은
$$
\begin{aligned}
&-\frac{(-i)^{n+1}i^n}{k}\,(2n + 1)\,\frac{b_n(t)}{\mathsf{h}_n(t)}\operatorname{Leg}_n(s) \\
&\ = \frac ik\,(2n + 1)\,\frac{b_n(t)}{\mathsf{h}_n(t)}\operatorname{Leg}_n(s)
\end{aligned}
$$
이다.

**(3).** $\mathbb{S}^2$ 위의 적분은 [[spherical-mean-in-rn|구면 위의 평균]] $\mathsf{m}$의 $4\pi$배이다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)). (2)의 급수의 부분합의 절댓값의 제곱은 $|A|^2$으로 고르게 수렴하고, $\operatorname{Leg}_n(\langle \hat{x}, d \rangle)$들은 직교하며 제곱의 평균이 $\frac{1}{2n+1}$이다(덧셈 정리의 (2)). 따라서
$$
\mathsf{m}(|A|^2) = \frac{1}{k^2}\sum_{n=0}^{\infty}(2n + 1)\Bigl|\frac{b_n(t)}{\mathsf{h}_n(t)}\Bigr|^2
$$
이다.

**(4).** $b_0(t) = \operatorname{Re}\mathsf{h}_0(t) = \frac{\sin t}{t}$이고 $\mathsf{h}_0(t) = -\frac{ie^{it}}{t}$이므로 $b_0(t)/\mathsf{h}_0(t) = i\sin t\,e^{-it}$이다. (2)의 $n = 0$인 항은 $-\frac{\sin t}{k}e^{-it} = -a\frac{\sin t}{t}e^{-it}$이다. $n \ge 1$인 항의 절댓값의 합은 공의 바깥 문제의 (5)에서 $N = 0$으로 두면
$$
a\sum_{n=1}^{\infty}\Bigl(\frac{t^n}{(2n - 1)!!}\Bigr)^2 \le a\sum_{n=1}^{\infty}\frac{t^{2n}}{(n - 1)!}
$$
이하이고, 오른쪽은 $at^2e^{t^2}$이다. $(2n - 1)!! \ge (n - 1)!$이고 $(2n - 1)!! \ge 1$인 것을 썼다.

(3)의 $n = 0$인 항은 $4\pi a^2\bigl(\frac{\sin t}{t}\bigr)^2$이다. 나머지는 음이 아니고, 구면 한켈 함수의 (4)의 (iii)에 의해 $4\pi a^2$의
$$
\begin{aligned}
&\sum_{n=1}^{\infty}\frac{(2n + 1)\,t^{4n}}{((2n + 1)!!\,(2n - 1)!!)^2} \\
&\ = \sum_{n=1}^{\infty}\frac{t^{4n}}{(2n + 1)((2n - 1)!!)^4} \\
&\ \le \frac13\sum_{n=1}^{\infty}\frac{t^{4n}}{(n - 1)!} = \frac{t^4}{3}e^{t^4}
\end{aligned}
$$
배 이하이다. $\bigl(\frac{\sin t}{t}\bigr)^2 = 1 - \frac{t^2}{3} + O(t^4)$이므로 나머지 주장이 나온다.

**(5).** 평면파의 르장드르 전개의 (3)에 의해
$$
\begin{aligned}
&u^i(x) \\
&\ = \sum_{n=0}^{\infty}(2n + 1)\,i^n\,b_n(kr)\operatorname{Leg}_n(s)
\end{aligned}
$$
의 급수는 꼬리가 $\sum_{n>N}\frac{(kr)^n}{n!}$ 이하이므로 $\mathbb{R}^3$의 콤팩트 집합마다 고르게 수렴한다. 항은 해이므로([[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 (1)의 (iii)) [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 항마다 미분할 수 있다. (1)의 급수도 $r = a$의 둘레에서 항마다 미분할 수 있으므로, $r = a$에서 $\partial_ru$는
$$
\begin{aligned}
&\sum_{n=0}^{\infty}(2n + 1)\,i^n\,k \\
&\quad \cdot \frac{b_n'(t)\mathsf{h}_n(t) - b_n(t)\mathsf{h}_n'(t)}{\mathsf{h}_n(t)}\operatorname{Leg}_n(s)
\end{aligned}
$$
이다. $\mathsf{h}_n = b_n + i\mathsf{y}_n$이므로 분자는 $-i(b_n\mathsf{y}_n' - b_n'\mathsf{y}_n) = -\frac{i}{t^2}$이고(구면 한켈 함수의 (2)) $\frac{k}{t^2} = \frac{1}{ka^2}$이다.
:::

## 예시와 반례

:::example[반지름이 1 인 공의 값]
$a = 1$일 때 (3)을 더하면 다음과 같습니다.

| $k$ | $\Sigma_{\mathrm{sc}}$ | $\Sigma_{\mathrm{sc}}/(2\pi a^2)$ |
|---|---|---|
| $0.5$ | $11.753$ | $1.871$ |
| $1$ | $10.626$ | $1.691$ |
| $2$ | $9.422$ | $1.500$ |
| $5$ | $8.176$ | $1.301$ |
| $10$ | $7.531$ | $1.199$ |
| $20$ | $7.092$ | $1.129$ |
| $40$ | $6.802$ | $1.083$ |

$k \to 0+$의 극한은 $4\pi \approx 12.566$입니다. $k$가 커지면 표의 값은 그림자 넓이의 두 배인 $2\pi a^2$에 다가갑니다. 이 항목은 그 극한을 증명하지 않습니다.
:::

:::example[앞쪽과 뒤쪽]
$a = 1$, $k = 1$이면 앞쪽($\hat{x} = d$)에서 $A \approx -1.169 + 0.846i$, 뒤쪽($\hat{x} = -d$)에서 $A \approx 0.087 + 0.573i$입니다. 세기 $|A|^2$은 $2.08$과 $0.336$이므로 앞쪽이 여섯 배쯤 셉니다. $k = 10$이면 앞쪽에서 $A \approx -2.002 + 5.993i$이고 $|A|^2 \approx 39.9$인데, 뒤쪽에서는 $|A|^2 \approx 0.25$입니다. 짧은 파장에서 앞으로 나가는 산란파가 센 것은 공 뒤의 그림자를 만들기 위해서입니다. 그림자는 들어온 파동을 산란파가 지운 곳입니다.
:::

:::counterexample[파수가 반지름의 π 배일 때에도 공명은 없다]
$ka = \pi$이면 $b_0(ka) = 0$이고 $k^2$은 공의 디리클레 고윳값입니다. 안쪽 문제는 해가 없거나 여럿일 수 있습니다. 바깥 문제에서는 (3)의 $n = 0$인 항이 사라질 뿐이고, $a = 1$이면 $\Sigma_{\mathrm{sc}} \approx 8.749$로 이웃한 파수에서와 비슷합니다. 안쪽의 공명은 공의 바깥에서는 보이지 않습니다.
:::

:::counterexample[낮은 진동수의 극한은 먼 곳까지 고르지 않다]
$k \to 0+$일 때 산란파는 $-\frac ar$로 다가가고 전체 파동은 $1 - \frac ar$로 다가갑니다. 그러나 이 수렴은 $r$가 유계인 곳에서만 고르게 성립합니다. $k$가 아무리 작아도 $r$가 $\frac1k$보다 큰 곳에서는 $-\frac are^{ik(r-a)}$의 위상이 $-\frac ar$의 것과 크게 어긋납니다. 에너지가 빠져나간다는 사실은 $k = 0$의 극한에서는 보이지 않습니다.
:::

## 확인 질문

:::check[공의 반지름을 두 배로, 파장도 두 배로 하면 산란 단면적은 어떻게 되나요?]
네 배가 됩니다. $ka$가 그대로이므로 (3)의 합은 같고 앞의 $\frac{4\pi}{k^2}$이 네 배가 됩니다.
:::

:::check[앞쪽의 값 A(d) 하나만 알면 산란 단면적을 알 수 있나요?]
그렇습니다. $\mathsf{h}_n$의 실수부가 $b_n$이므로 $\operatorname{Re}\frac{b_n}{\mathsf{h}_n} = \bigl|\frac{b_n}{\mathsf{h}_n}\bigr|^2$이고, $\operatorname{Leg}_n(1) = 1$입니다. 그래서 (2)와 (3)에서 $\Sigma_{\mathrm{sc}} = \frac{4\pi}{k}\operatorname{Im}A(d)$입니다. $a = k = 1$이면 $4\pi \cdot 0.8456 \approx 10.626$입니다.
:::
