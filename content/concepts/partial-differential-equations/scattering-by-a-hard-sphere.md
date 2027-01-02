---
title: 단단한 공에 의한 산란
title_en: Scattering by a Sound-Hard Sphere
aliases: [단단한 구의 산란, 레일리 산란의 음향 꼴, 음향 강성 구, scattering by a sound-hard sphere, rigid sphere scattering]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "35J05", "76Q05"]
level: grad
summary: 평면파가 움직이지 않는 단단한 공에 부딪혀 퍼지는 파동을 급수로 적는다. 파장이 공보다 훨씬 길면 흩어지는 에너지가 파수의 네제곱과 반지름의 여섯제곱에 비례하고, 앞쪽보다 뒤쪽으로 더 많이 흩어진다는 것을 오차와 함께 증명한다.
requires: [scattering-by-a-soft-sphere, exterior-helmholtz-problem-for-a-ball, spherical-hankel-functions, plane-wave-expansion, legendre-polynomials, addition-theorem-for-spherical-harmonics, uniqueness-for-exterior-helmholtz-problems, separation-for-the-helmholtz-equation, analyticity-of-helmholtz-solutions, spherical-mean-in-rn, far-field-pattern, radiation-condition, time-harmonic-waves]
proof: full
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "4.1절 식 (4.3)–(4.13) pp.9–10"
    checked: original
    note: "공의 바깥의 방사하는 해를 구면조화함수로 펼치고 그 바깥쪽 미분의 계수를 로그도함수로 적는다. 미분이 주어진 문제에 평면파를 넣은 (1)–(3), 낮은 진동수의 어림 (4)와 (5), 그 증명은 이 사이트에서 썼다. 출처의 파수 s 는 이 사이트의 −ik 이다."
  - ref: mansuripur-scattering-tutorial
    loc: "부록 M 식 (M9)–(M11) pp.43–44"
    checked: original
    note: "전자기파가 작은 완전 도체 공에 부딪히는 문제이며, 정지한 장의 어림으로 미분 산란 단면적이 파수의 네제곱과 반지름의 여섯제곱에 비례한다는 것을 얻는다. (4), (5)의 차수와 같고 뒤쪽이 앞쪽보다 센 것도 같지만, 방정식과 경계 조건이 달라 상수는 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $k$, $a$, $E$, $r$, $\hat{x}$, $d$, $s = \langle \hat{x}, d \rangle$, $u^i(x) = e^{ik\langle x, d \rangle}$, $b_n$, $\mathsf{h}_n$, $\operatorname{Leg}_n$은 [[scattering-by-a-soft-sphere|부드러운 공에 의한 산란]]의 것이다.

$E$에서 [[radiation-condition|방사하는 해]]이고 $u^s$와 일계 편도함수가 $\overline{E}$의 연속함수로 넓혀지며 $r = a$에서 $\partial_r(u^i + u^s) = 0$인 함수 $u^s$가 정확히 하나 있다. 이것이 [[time-harmonic-waves|단단한 벽]]인 공 $\lVert x \rVert \le a$의 산란파이다. $A$는 그 [[far-field-pattern|먼 곳에서의 모양]]이고 $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma$이다. 다음이 성립한다.

1. (**산란파**)
   $$
   \begin{aligned}
   u^s(x) &= -\sum_{n=0}^{\infty}(2n + 1)\,i^n\,\frac{b_n'(ka)}{\mathsf{h}_n'(ka)} \\
   &\qquad \cdot \mathsf{h}_n(kr)\operatorname{Leg}_n(s)
   \end{aligned}
   $$
   이다. 급수는 $\mathbb{R}^3 - \{0\}$의 콤팩트 집합마다 편도함수까지 고르게 수렴하고 그곳에서 해이다.
2. (**먼 곳에서의 모양**)
   $$
   \begin{aligned}
   A(\hat{x}) &= \frac ik\sum_{n=0}^{\infty}(2n + 1) \\
   &\qquad \cdot \frac{b_n'(ka)}{\mathsf{h}_n'(ka)}\operatorname{Leg}_n(s)
   \end{aligned}
   $$
   이고 급수는 고르게 절대수렴한다.
3. (**산란 단면적**)
   $$
   \Sigma_{\mathrm{sc}} = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)\Bigl|\frac{b_n'(ka)}{\mathsf{h}_n'(ka)}\Bigr|^2
   $$
   이다.
4. (**파장이 긴 때**) $k$, $a$, $d$와 상관없는 실수 $C$가 있어, $0 < ka \le 1$이면 모든 $\hat{x}$에서
   $$
   \Bigl|A(\hat{x}) - k^2a^3\Bigl(\frac s2 - \frac13\Bigr)\Bigr| \le C\,k^4a^5
   $$
   이고
   $$
   \Bigl|\Sigma_{\mathrm{sc}} - \frac{7\pi}{9}\,k^4a^6\Bigr| \le C\,k^6a^8
   $$
   이다.
5. (**부드러운 공과의 비**) 반지름과 파수가 같은 부드러운 공의 산란 단면적을 $\Sigma_{\mathrm{sc}}^{0}$이라 하면 $ka \to 0+$일 때
   $$
   \frac{1}{(ka)^4}\cdot\frac{\Sigma_{\mathrm{sc}}}{\Sigma_{\mathrm{sc}}^{0}} \to \frac{7}{36}
   $$
   이다.
:::

:::english
The space dimension is $3$. The symbols $k$, $a$, $E$, $r$, $\hat{x}$, $d$, $s = \langle \hat{x}, d \rangle$, $u^i(x) = e^{ik\langle x, d \rangle}$, $b_n$, $\mathsf{h}_n$, $\operatorname{Leg}_n$ are those of scattering by a sound-soft sphere.

There is exactly one outgoing solution $u^s$ in $E$ such that $u^s$ and its first partial derivatives extend continuously to $\overline{E}$ and $\partial_r(u^i + u^s) = 0$ for $r = a$. It is the scattered wave of the sound-hard ball $\lVert x \rVert \le a$. Let $A$ be its far field pattern and $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma$. The following hold.

1. (**Scattered wave**)
   $$
   \begin{aligned}
   u^s(x) &= -\sum_{n=0}^{\infty}(2n + 1)\,i^n\,\frac{b_n'(ka)}{\mathsf{h}_n'(ka)} \\
   &\qquad \cdot \mathsf{h}_n(kr)\operatorname{Leg}_n(s) .
   \end{aligned}
   $$
   The series converges with all derivatives uniformly on compact subsets of $\mathbb{R}^3 - \{0\}$ and is a solution there.
2. (**Far field pattern**)
   $$
   \begin{aligned}
   A(\hat{x}) &= \frac ik\sum_{n=0}^{\infty}(2n + 1) \\
   &\qquad \cdot \frac{b_n'(ka)}{\mathsf{h}_n'(ka)}\operatorname{Leg}_n(s) ,
   \end{aligned}
   $$
   and the series converges absolutely and uniformly.
3. (**Scattering cross section**)
   $$
   \Sigma_{\mathrm{sc}} = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)\Bigl|\frac{b_n'(ka)}{\mathsf{h}_n'(ka)}\Bigr|^2 .
   $$
4. (**Long waves**) There is a real $C$, independent of $k$, $a$ and $d$, such that for $0 < ka \le 1$ and all $\hat{x}$
   $$
   \Bigl|A(\hat{x}) - k^2a^3\Bigl(\frac s2 - \frac13\Bigr)\Bigr| \le C\,k^4a^5
   $$
   and
   $$
   \Bigl|\Sigma_{\mathrm{sc}} - \frac{7\pi}{9}\,k^4a^6\Bigr| \le C\,k^6a^8 .
   $$
5. (**Ratio to the soft sphere**) Let $\Sigma_{\mathrm{sc}}^{0}$ be the scattering cross section of the sound-soft ball with the same radius and wavenumber. As $ka \to 0+$,
   $$
   \frac{1}{(ka)^4}\cdot\frac{\Sigma_{\mathrm{sc}}}{\Sigma_{\mathrm{sc}}^{0}} \to \frac{7}{36} .
   $$
:::

## 직관

단단한 공은 압력을 견디지만 움직이지 않습니다. 공기가 공을 뚫고 지나갈 수 없다는 것이 조건입니다. 파장이 공보다 훨씬 길면 공기는 공을 가볍게 돌아갑니다. 공이 하는 일은 두 가지뿐입니다.

첫째, 압력이 오를 때 둘레의 공기는 조금 눌리는데 공은 눌리지 않습니다. 눌리지 않은 만큼의 공기를 밖으로 내보내는 셈이므로 공은 모든 방향으로 고르게 약한 파동을 냅니다. 둘째, 공기는 앞뒤로 흔들리는데 공은 가만히 있습니다. 공기에서 보면 공이 거꾸로 흔들리는 셈이고, 흔들리는 공은 앞과 뒤로 부호가 반대인 파동을 냅니다.

두 파동의 크기가 같은 차수여서 서로 겹칩니다. 앞쪽에서는 거의 지우고($\frac12 - \frac13$) 뒤쪽에서는 더해집니다($-\frac12 - \frac13$). 그래서 작은 단단한 공은 소리를 주로 온 쪽으로 돌려보냅니다.

두 효과 모두 파장이 길수록 사라집니다. 압력을 $0$으로 만들어야 하는 부드러운 공은 아무리 긴 파장이라도 그만큼을 흩뜨려야 했습니다. 단단한 공에서는 흩어지는 에너지가 파수의 네제곱으로 줄어듭니다. 짧은 파장이 훨씬 많이 흩어진다는 이 법칙은 작은 알갱이가 흩뜨리는 빛에서도 나타나고, 거기서는 레일리 산란이라 부릅니다.

:::figure{name="scattering-by-a-hard-sphere" alt="위 그림은 왼쪽에서 온 평면파가 흩어지는 세기를 방향마다 중심에서의 거리로 나타낸 닫힌 곡선이다. ka가 2일 때 앞쪽과 양옆으로 세 갈래로 불룩하고 뒤쪽은 작다. 아래 그림은 산란 단면적을 그림자 넓이의 두 배로 나눈 값으로, 단단한 공은 0에서 올라가고 부드러운 공은 2에서 내려와 둘 다 1 쪽으로 간다."}
(2)의 $|A|$를 방향마다 중심에서의 거리로 그리고, 가장 큰 값을 바깥 원에 맞추었습니다. $ka$가 작으면 주로 뒤쪽으로 흩어지고 (4)의 주된 항(점선, $ka \le 1$에서만 그렸습니다)과 거의 겹칩니다. $ka$를 키우면 갈래가 늘고 앞쪽이 가장 세집니다. 급수는 처음 몇 항($ka$를 올림한 수에 $11$을 더한 개수)까지 더해 수치로 계산했습니다.
:::

## 증명

:::idea
평면파의 바깥쪽 미분을 르장드르 급수로 펼쳐 바깥쪽 미분이 주어진 공의 바깥 문제에 넣는다. 파장이 길 때는 $n = 0$과 $n = 1$의 계수가 같은 차수로 작으므로 둘을 모두 계산하고, $n \ge 2$는 어림한다.
:::

:::hint[1]
$b_{n+1} = \frac nt  b_n - b_n'$이므로 $b_n'$의 크기는 $b_n$과 $b_{n+1}$의 크기로 눌린다.
:::

:::hint[2]
$\mathsf{h}_0' = -\mathsf{h}_1$이고 $t^3\mathsf{h}_1'(t) = 2i\,e^{it}\bigl(1 - it - \frac{t^2}{2}\bigr)$이다.
:::

:::proof
$t = ka$로 쓴다. [[spherical-hankel-functions|구면 한켈 함수]]의 정의식 $\mathsf{h}_{n+1} = \frac nt \mathsf{h}_n - \mathsf{h}_n'$의 실수부에서 $b_n' = \frac nt b_n - b_{n+1}$이다. [[plane-wave-expansion|평면파의 르장드르 전개]]의 (2)에서 $|b_n(t)| \le \frac{2^nn!}{(2n+1)!}t^n = \frac{t^n}{(2n+1)!!}$이므로
$$
|b_n'(t)| \le \frac{(n + t^2)\,t^{n-1}}{(2n + 1)!!} \quad (\mathrm{B})
$$
이다($n = 0$이면 $|b_0'| = |b_1| \le \frac t3$이다).

**(1).** 평면파의 르장드르 전개의 (3)에 의해 $u^i$의 급수는 꼬리가 $\sum_{n>N}\frac{(kr)^n}{n!}$ 이하이므로 $\mathbb{R}^3$의 콤팩트 집합마다 고르게 수렴한다. 항은 해이므로([[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 (1)의 (iii)) [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 편도함수의 급수도 그렇다. 그러므로 $r = a$에서 $-\partial_ru^i$는
$$
h_n = -(2n + 1)\,i^n\,k\,b_n'(t)\operatorname{Leg}_n(s)
$$
의 합이고 급수는 고르게 수렴한다. [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (2)에 의해 $h_n$은 $n$차 구면조화함수의 복소수배이므로 이것이 성분이다. $|\operatorname{Leg}_n(s)| \le 1$과 (B)에 의해 모든 $\rho > 1$에서 $\sum_n\rho^n\max|h_n| < \infty$이다. [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 (2)에 의해 적은 급수는 방사하는 해이고 $r > \frac a\rho$까지 편도함수와 함께 수렴하며 $r = a$에서 $\partial_ru^s = -\partial_ru^i$이다. $\rho$는 얼마든지 크게 잡을 수 있다. 하나뿐인 것은 [[uniqueness-for-exterior-helmholtz-problems|바깥 문제의 유일성]]의 (3)이다($\beta = 0$).

**(2), (3).** (1)의 급수는 $g_n = -(2n + 1)\,i^n\,\frac{b_n'(t)}{\mathsf{h}_n'(t)}\,\mathsf{h}_n(t)\operatorname{Leg}_n(s)$인 공의 바깥 문제의 (1)의 급수이므로 그 (3)에서 (2)가 나온다. $\mathbb{S}^2$ 위의 적분은 [[spherical-mean-in-rn|구면 위의 평균]]의 $4\pi$배이고, $\operatorname{Leg}_n(\langle \hat{x}, d \rangle)$들은 직교하며 제곱의 평균이 $\frac{1}{2n+1}$이다(덧셈 정리의 (2)). (2)의 급수가 고르게 수렴하므로 $|A|^2$을 항마다 적분하여 (3)을 얻는다.

**(4).** $0 < t \le 1$이라 하고 $\gamma_n = \frac{b_n'(t)}{\mathsf{h}_n'(t)}$로 쓴다. 아래에서 $O$의 상수는 $0 < t \le 1$에서 $t$와 $n$에 상관없다.

($n \ge 2$) 공의 바깥 문제의 (8)의 (ii)에 의해 $|\mathfrak{z}_n(t)| \ge n + 1 - t \ge n$이고 구면 한켈 함수의 (4)의 (ii)에 의해 $|\mathsf{h}_n(t)| \ge (2n - 1)!!\,t^{-n-1}$이므로 $|\mathsf{h}_n'(t)| \ge n\,(2n - 1)!!\,t^{-n-2}$이다. (B)와 $n + t^2 \le 2n$에서
$$
|\gamma_n| \le \frac{2t^{2n+1}}{(2n + 1)!!\,(2n - 1)!!}
$$
이고
$$
\begin{aligned}
&\sum_{n=2}^{\infty}(2n + 1)|\gamma_n| \\
&\ \le 2\sum_{n=2}^{\infty}\frac{t^{2n+1}}{((2n - 1)!!)^2} = O(t^5)
\end{aligned}
$$
이다.

($n = 0$) $b_0' = -b_1$, $\mathsf{h}_0' = -\mathsf{h}_1$이므로 $\gamma_0 = b_1/\mathsf{h}_1$이다. $b_1(t) = \frac{\sin t}{t^2} - \frac{\cos t}{t} = \frac t3(1 + O(t^2))$이고
$$
\begin{aligned}
\mathsf{h}_1(t) &= -\frac{(t + i)e^{it}}{t^2} \\
&= -\frac{i}{t^2}(1 - it)e^{it} \\
&= -\frac{i}{t^2}\bigl(1 + O(t^2)\bigr)
\end{aligned}
$$
이므로 $\gamma_0 = \frac{i t^3}{3} + O(t^5)$이다.

($n = 1$) $b_1' = b_0 - \frac2t b_1 = \frac13 + O(t^2)$이다. 구면 한켈 함수의 (1)의 (iii)에서
$$
\begin{aligned}
\mathsf{h}_1'(t) &= \mathsf{h}_0(t) - \frac2t\mathsf{h}_1(t) \\
&= \frac{2i}{t^3}\Bigl(1 - it - \frac{t^2}{2}\Bigr)e^{it} \\
&= \frac{2i}{t^3}\bigl(1 + O(t^2)\bigr)
\end{aligned}
$$
이므로 $\gamma_1 = -\frac{i t^3}{6} + O(t^5)$이다.

(2)에서 $|\operatorname{Leg}_n(s)| \le 1$이므로
$$
\begin{aligned}
A &= \frac ik\Bigl(\frac{it^3}{3} - \frac{it^3}{2}s + O(t^5)\Bigr) \\
&= k^2a^3\Bigl(\frac s2 - \frac13\Bigr) + O(k^4a^5)
\end{aligned}
$$
이다. (3)에서 $|\gamma_0|^2 = \frac{t^6}{9} + O(t^8)$, $3|\gamma_1|^2 = \frac{t^6}{12} + O(t^8)$이고 $n \ge 2$의 합은 $O(t^{10})$이므로
$$
\begin{aligned}
\Sigma_{\mathrm{sc}} &= \frac{4\pi}{k^2}\Bigl(\frac19 + \frac1{12}\Bigr)t^6 + O\Bigl(\frac{t^8}{k^2}\Bigr) \\
&= \frac{7\pi}{9}k^4a^6 + O(k^6a^8)
\end{aligned}
$$
이다.

**(5).** 부드러운 공의 산란의 (4)에 의해 $\frac{\Sigma_{\mathrm{sc}}^0}{4\pi a^2} \to 1$이고, (4)에 의해 $\frac{\Sigma_{\mathrm{sc}}}{(ka)^4a^2} \to \frac{7\pi}{9}$이다.
:::

## 예시와 반례

:::example[진동수가 두 배이면]
반지름이 $1\,\mathrm{cm}$인 단단한 공에 공기 중의 소리($c = 340\,\mathrm{m/s}$)가 부딪힌다고 합시다. $440\,\mathrm{Hz}$에서 $ka \approx 0.081$이고 (4)의 주된 항은 $\frac{7\pi}{9}(ka)^4a^2 \approx 1.1 \times 10^{-4}\,a^2$입니다. 그림자의 넓이 $\pi a^2$의 약 삼만분의 일입니다. $880\,\mathrm{Hz}$에서는 그 열여섯 배입니다. 작은 물체가 높은 소리는 가리고 낮은 소리는 거의 그대로 지나가게 하는 까닭입니다.
:::

:::example[두 공의 산란 단면적]
$a = 1$일 때 (3)의 값을 부드러운 공의 것과 나란히 적고 $2\pi a^2$으로 나누면 다음과 같습니다.

| $k$ | 단단한 공 | 부드러운 공 |
|---|---|---|
| $1$ | $0.161$ | $1.691$ |
| $2$ | $0.391$ | $1.500$ |
| $5$ | $0.652$ | $1.301$ |
| $10$ | $0.785$ | $1.199$ |

긴 파장에서는 크게 다르지만 파장이 짧아지면 하나는 아래에서, 하나는 위에서 가까워집니다.
:::

:::counterexample[n = 0 인 항만 더하기]
부드러운 공에서는 긴 파장에서 $n = 0$만 남았습니다. 단단한 공에서 그렇게 하면 $A \approx -\frac13k^2a^3$이 되어 모든 방향으로 고르게 흩어진다는 틀린 답이 나오고, 산란 단면적도 $\frac{4\pi}{9}k^4a^6$으로 맞는 값의 $\frac47$입니다. $n = 1$의 계수가 같은 차수로 작기 때문입니다.
:::

:::counterexample[조용한 방향이 정확히 0 은 아니다]
(4)의 주된 항은 $s = \frac23$, 곧 앞쪽에서 약 $48$도 벗어난 방향에서 $0$입니다. 그렇다고 그 방향에서 $A$가 $0$이라는 말은 아닙니다. $a = 1$, $k = 0.1$이면 그 방향에서 $|A|$는 약 $1.1 \times 10^{-5}$으로, 뒤쪽의 약 $8.3 \times 10^{-3}$보다 훨씬 작을 뿐입니다.
:::

## 확인 질문

:::check[작은 단단한 공의 산란은 앞쪽과 뒤쪽 가운데 어느 쪽이 몇 배 센가요?]
뒤쪽이 약 $25$배 셉니다. (4)의 주된 항이 앞쪽에서 $\frac16k^2a^3$, 뒤쪽에서 $-\frac56k^2a^3$이고 세기는 그 제곱입니다.
:::

:::check[왜 나누는 수 h′ₙ(ka)가 0 이 되지 않나요?]
구면 한켈 함수의 (5)에 의해 $\mathfrak{z}_n$의 실수부가 $-1$ 이하이기 때문입니다. $b_n'(ka)$는 $0$이 될 수 있고, 그때는 그 차수의 산란파가 없습니다.
:::
