---
title: 슈뢰딩거 방정식의 크랭크–니컬슨 방법
title_en: The Crank–Nicolson Method for the Schrödinger Equation
aliases: [슈뢰딩거 방정식의 크랭크–니컬슨 차분법, 케일리 변환 방법, 크랭크–니컬슨의 위상 오차, Crank–Nicolson scheme for the Schrödinger equation, Cayley transform method]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12", "35Q41"]
level: grad
summary: "구간 위의 슈뢰딩거 방정식을 자리에서는 가운데 차분으로, 시각에서는 앞뒤 시각의 평균으로 바꾼 크랭크–니컬슨 방법을 다룬다. 걸음이 아무리 커도 풀리고 제곱합과 에너지가 보존된다는 것, 매끄러운 해에서 오차가 두 간격의 제곱에 비례한다는 것, 그리고 보존과 상관없이 위상이 틀릴 수 있다는 것을 증명한다. 시간에 따라 변하는 퍼텐셜과 세제곱 비선형항이 있을 때의 꼴도 적는다."
requires: [absolute-value, order-properties-of-reals, cosine-and-sine, mathematical-induction, higher-derivative, taylor-theorem, mean-value-theorem, derivative-and-monotonicity, integrals-of-real-rational-functions, complex-field, modulus-of-complex-number, complex-exponential-function, complex-inner-product-space, complex-cauchy-schwarz-inequality, norm-in-inner-product-space, self-adjoint-map, spectral-theorem, explicit-scheme-for-the-heat-equation, leapfrog-scheme]
proof: full
sources:
  - ref: besse-et-al-energy-preserving-nls
    loc: "2절 Preservation of energy and Crank-Nicolson scheme, 식 (3)–(7), p.2–3"
    checked: original
    note: "(7)의 비선형 방법은 출처의 식 (5)에서 비선형항의 지수가 1 이고 회전항과 합성곱항이 없는 경우이다. 일반 지수에서 쓰는 몫은 식 (6)에 있다. 방정식에 해의 차의 켤레를 곱해 에너지 보존을 얻는 계산은 p.2–3 에 있고, (7)의 증명이 같은 계산을 격자 위에서 한다. 출처의 에너지는 이 항목의 것의 반이다. 선형 방정식의 오차 어림 (2), 위상의 어림 (3), 소거법 (5)의 증명은 이 사이트에서 썼다."
  - ref: mennemann-juengel-pml-and-transparent-boundaries
    loc: "2.2절 Wave packets, 식 (20)–(22), p.12; 2.3절, 식 (28), p.15"
    checked: original
    note: "공간만 차분한 방정식 (20)에 시각의 중점에서 잰 퍼텐셜과 앞뒤 값의 평균을 넣은 식 (22)가 이 항목의 (6)과 같은 꼴이다. 한 걸음의 위상에서 나오는 에너지와 진동수의 관계를 아크탄젠트로 적은 식 (28)이 (3)의 것과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell > 0$은 실수, $J \ge 2$는 정수이고 $h = \ell/J$, $x_j = jh$이다. $V : [0, \ell] \to \mathbb{R}$는 함수, $k > 0$은 시각의 간격, $t_m = mk$이다. 이 단원에서 $i$는 허수단위이다.

**격자열.** $W_0 = W_J = 0$인 복소수의 열 $W = (W_0, \dots, W_J)$ 전체를 $\mathcal{V}_J^{\mathbb{C}}$로 쓴다. [[leapfrog-scheme|파동방정식의 도약법]]의 격자열 공간 $\mathcal{V}_J$에서 값을 복소수로 바꾼 것이다.
$$
\begin{aligned}
\langle W, Z \rangle_h &= h\sum_{j=1}^{J-1}W_j\overline{Z_j}, \\
\lVert W \rVert_h &= \sqrt{\langle W, W \rangle_h}
\end{aligned}
$$
로 두고, $1 \le j \le J - 1$에서
$$
\begin{aligned}
(L_hW)_j = &-\frac{W_{j+1} - 2W_j + W_{j-1}}{2h^2} \\
&+ V(x_j)W_j
\end{aligned}
$$
이고 양 끝에서 $0$인 격자열을 $L_hW$로 쓴다.

**방법.** $U^0 \in \mathcal{V}_J^{\mathbb{C}}$에서 시작해 $m \ge 0$마다
$$
i\,\frac{U^{m+1} - U^m}{k} = L_h\,\frac{U^{m+1} + U^m}{2}
$$
인 $U^{m+1} \in \mathcal{V}_J^{\mathbb{C}}$를 구한다. 이것을 양 끝에서 $0$인 $i\partial_tu = -\tfrac{1}{2}\partial_x^2u + Vu$의 **크랭크–니컬슨 방법**(Crank–Nicolson method)이라 한다. 고쳐 쓰면 $\bigl( 1 + \tfrac{ik}{2}L_h \bigr)U^{m+1} = \bigl( 1 - \tfrac{ik}{2}L_h \bigr)U^m$이다.

다음이 성립한다.

1. (**풀리고 보존된다**) $k > 0$과 $V$가 무엇이든 다음이 성립한다.
   - (i) $U^{m+1}$은 정확히 하나 있다. $\lVert U^m \rVert_h$와 $\langle L_hU^m, U^m \rangle_h$는 $m$에 따라 변하지 않는다.
   - (ii) $\mathcal{V}_J$의 원소로 된 $\mathcal{V}_J^{\mathbb{C}}$의 정규직교 기저 $Z^1, \dots, Z^{J-1}$과 실수 $\mu_1 \le \dots \le \mu_{J-1}$이 있어 $L_hZ^n = \mu_nZ^n$이다. $V_- \le V(x_j) \le V_+$이면
     $$
     \begin{aligned}
     \mu_n &\ge V_- + \frac{2}{h^2}\sin^2\frac{\pi}{2J}, \\
     \mu_n &\le V_+ + \frac{2}{h^2}\cos^2\frac{\pi}{2J}
     \end{aligned}
     $$
     이고 $\mu_{J-1} \ge V_- + \tfrac{2}{h^2}\cos^2\tfrac{\pi}{2J}$이다. $V = 0$이면 $\mu_n = \tfrac{2}{h^2}\sin^2\tfrac{n\pi}{2J}$이다.
   - (iii) $U^m = \sum_{n=1}^{J-1}g_n^m\langle U^0, Z^n \rangle_hZ^n$이고 $g_n = \dfrac{1 - ik\mu_n/2}{1 + ik\mu_n/2}$, $|g_n| = 1$이다.
2. (**오차**) $T > 0$이고 $u : [0, \ell] \times [0, T] \to \mathbb{C}$와 실수 $M_3$, $M_4$가 다음을 만족한다고 하자.
   - (가) 모든 $t$에서 $u(\cdot, t)$는 $[0, \ell]$에서 네 번 미분가능하고 $|\partial_x^4u| \le M_4$이다.
   - (나) $0 < x < \ell$에서 $u(x, \cdot)$는 $[0, T]$에서 세 번 미분가능하고 $|\partial_t^3u| \le M_3$이다.
   - (다) $0 < x < \ell$, $0 \le t \le T$에서 $i\partial_tu = -\tfrac{1}{2}\partial_x^2u + Vu$이고, $u(0, t) = u(\ell, t) = 0$이다.

   $U^0_j = u(x_j, 0)$에서 시작하면 $t_m \le T$인 모든 $m$에서
   $$
   \begin{aligned}
   &\Bigl( h\sum_{j=1}^{J-1}|U^m_j - u(x_j, t_m)|^2 \Bigr)^{1/2} \\
   &\quad \le \sqrt{\ell}\,t_m\Bigl( \frac{k^2M_3}{12} + \frac{h^2M_4}{24} \Bigr)
   \end{aligned}
   $$
   이다. 복소숫값 함수의 미분은 실수부와 허수부마다 한다.
3. (**위상의 오차**)
   - (i) $\omega_n = \tfrac{2}{k}\arctan\tfrac{k\mu_n}{2}$이면 $g_n^m = \exp(-i\omega_nt_m)$이고 $|\omega_n - \mu_n| \le \tfrac{1}{12}k^2|\mu_n|^3$이다.
   - (ii) 모든 실수 $p$에서 $0 \le \tfrac{1}{2}p^2 - \tfrac{2}{h^2}\sin^2\tfrac{ph}{2} \le \tfrac{1}{24}p^4h^2$이다.
4. (**큰 걸음은 지우지 않는다**) $\mu_n \ne 0$이면 $|g_n + 1| \le \dfrac{4}{k|\mu_n|}$이고 $|g_n| = 1$이다. 곧 $k|\mu_n|$이 큰 성분은 줄어들지 않고 걸음마다 부호가 거의 뒤집힌다.
5. (**한 걸음의 연산**) $d_j = 1 + \tfrac{ik}{2}\bigl( \tfrac{1}{h^2} + V(x_j) \bigr)$, $e = -\tfrac{ik}{4h^2}$이고 $F = \bigl( 1 - \tfrac{ik}{2}L_h \bigr)U^m$이라 하자. $p_1 = d_1$, $q_1 = F_1$이고 $2 \le j \le J - 1$에서
   $$
   \begin{aligned}
   p_j &= d_j - \frac{e^2}{p_{j-1}}, \\
   q_j &= F_j - \frac{e}{p_{j-1}}q_{j-1}
   \end{aligned}
   $$
   로 두면 모든 $j$에서 $\operatorname{Re} p_j \ge 1$이다. $U^{m+1}_{J-1} = q_{J-1}/p_{J-1}$이고, $j = J - 2, \dots, 1$에서 차례로 $U^{m+1}_j = (q_j - eU^{m+1}_{j+1})/p_j$이다. 한 걸음의 사칙연산은 $J$의 상수배 이하이다.
6. (**시간에 따라 변하는 퍼텐셜**) $V : [0, \ell] \times [0, T] \to \mathbb{R}$이고 $m$번째 걸음의 $L_h$에서 $V(x_j)$를 $V(x_j, t_m + \tfrac{k}{2})$로 바꾸자. $t_m \le T$까지 (1)의 (i)의 존재와 $\lVert U^m \rVert_h$의 보존이 그대로 성립한다. 또 (2)의 (가)–(다)가 이 $V$로 성립하고, $|u| \le M_0$, $|\partial_tu| \le M_1$이며, $V(x, \cdot)$가 두 번 미분가능하고 $|\partial_tV| \le N_1$, $|\partial_t^2V| \le N_2$이면 오차는
   $$
   \begin{aligned}
   \sqrt{\ell}\,t_m\Bigl( &\frac{k^2M_3}{12} + \frac{h^2M_4}{24} \\
   &+ \frac{k^2(2N_1M_1 + N_2M_0)}{8} \Bigr)
   \end{aligned}
   $$
   이하이다.
7. (**세제곱 비선형항**) $\kappa$가 실수이고 $U, U^+ \in \mathcal{V}_J^{\mathbb{C}}$가 $1 \le j \le J - 1$에서
   $$
   \begin{aligned}
   &i\,\frac{U^+_j - U_j}{k} = \Bigl( L_h\frac{U^+ + U}{2} \Bigr)_j \\
   &\quad + \kappa\,\frac{|U^+_j|^2 + |U_j|^2}{2}\cdot\frac{U^+_j + U_j}{2}
   \end{aligned}
   $$
   를 만족하면 $\lVert U^+ \rVert_h = \lVert U \rVert_h$이고, $\langle L_hW, W \rangle_h + \tfrac{\kappa}{2}h\sum_{j=1}^{J-1}|W_j|^4$은 $W = U^+$와 $W = U$에서 같다.
:::

:::english
Let $\ell > 0$ be real, $J \ge 2$ an integer, $h = \ell/J$ and $x_j = jh$. Let $V : [0, \ell] \to \mathbb{R}$ be a function, $k > 0$ the time step and $t_m = mk$. In this unit $i$ is the imaginary unit.

Let $\mathcal{V}_J^{\mathbb{C}}$ be the space of complex sequences $W = (W_0, \dots, W_J)$ with $W_0 = W_J = 0$, the complex version of the space $\mathcal{V}_J$ of real grid sequences. Put $\langle W, Z \rangle_h = h\sum_{j=1}^{J-1}W_j\overline{Z_j}$ and $\lVert W \rVert_h = \sqrt{\langle W, W \rangle_h}$. Let $L_hW$ be the grid sequence with zero ends and $(L_hW)_j = -\frac{1}{2h^2}(W_{j+1} - 2W_j + W_{j-1}) + V(x_j)W_j$ for $1 \le j \le J - 1$.

Starting from $U^0 \in \mathcal{V}_J^{\mathbb{C}}$, find for each $m \ge 0$ the $U^{m+1} \in \mathcal{V}_J^{\mathbb{C}}$ with
$$
i\,\frac{U^{m+1} - U^m}{k} = L_h\,\frac{U^{m+1} + U^m}{2}.
$$
This is the **Crank–Nicolson method** for $i\partial_tu = -\tfrac{1}{2}\partial_x^2u + Vu$ with zero boundary values. Equivalently, $\bigl( 1 + \tfrac{ik}{2}L_h \bigr)U^{m+1} = \bigl( 1 - \tfrac{ik}{2}L_h \bigr)U^m$.

The following hold.

1. (**Solvable and conservative**) For every $k > 0$ and every $V$:
   - (i) $U^{m+1}$ exists and is unique. Neither $\lVert U^m \rVert_h$ nor $\langle L_hU^m, U^m \rangle_h$ depends on $m$.
   - (ii) There are an orthonormal basis $Z^1, \dots, Z^{J-1}$ of $\mathcal{V}_J^{\mathbb{C}}$ consisting of elements of $\mathcal{V}_J$ and real numbers $\mu_1 \le \dots \le \mu_{J-1}$ with $L_hZ^n = \mu_nZ^n$. If $V_- \le V(x_j) \le V_+$, then $V_- + \tfrac{2}{h^2}\sin^2\tfrac{\pi}{2J} \le \mu_n \le V_+ + \tfrac{2}{h^2}\cos^2\tfrac{\pi}{2J}$ and $\mu_{J-1} \ge V_- + \tfrac{2}{h^2}\cos^2\tfrac{\pi}{2J}$. If $V = 0$, then $\mu_n = \tfrac{2}{h^2}\sin^2\tfrac{n\pi}{2J}$.
   - (iii) $U^m = \sum_{n=1}^{J-1}g_n^m\langle U^0, Z^n \rangle_hZ^n$ with $g_n = \frac{1 - ik\mu_n/2}{1 + ik\mu_n/2}$ and $|g_n| = 1$.
2. (**Error**) Let $T > 0$ and let $u : [0, \ell] \times [0, T] \to \mathbb{C}$ and real numbers $M_3$, $M_4$ satisfy the following. (a) For every $t$, $u(\cdot, t)$ is four times differentiable on $[0, \ell]$ and $|\partial_x^4u| \le M_4$. (b) For $0 < x < \ell$, $u(x, \cdot)$ is three times differentiable on $[0, T]$ and $|\partial_t^3u| \le M_3$. (c) $i\partial_tu = -\tfrac{1}{2}\partial_x^2u + Vu$ for $0 < x < \ell$, $0 \le t \le T$, and $u(0, t) = u(\ell, t) = 0$. If $U^0_j = u(x_j, 0)$, then for all $m$ with $t_m \le T$
   $$
   \begin{aligned}
   &\Bigl( h\sum_{j=1}^{J-1}|U^m_j - u(x_j, t_m)|^2 \Bigr)^{1/2} \\
   &\quad \le \sqrt{\ell}\,t_m\Bigl( \frac{k^2M_3}{12} + \frac{h^2M_4}{24} \Bigr).
   \end{aligned}
   $$
   Complex-valued functions are differentiated through their real and imaginary parts.
3. (**Phase error**)
   - (i) If $\omega_n = \tfrac{2}{k}\arctan\tfrac{k\mu_n}{2}$, then $g_n^m = \exp(-i\omega_nt_m)$ and $|\omega_n - \mu_n| \le \tfrac{1}{12}k^2|\mu_n|^3$.
   - (ii) For every real $p$, $0 \le \tfrac{1}{2}p^2 - \tfrac{2}{h^2}\sin^2\tfrac{ph}{2} \le \tfrac{1}{24}p^4h^2$.
4. (**Large steps do not damp**) If $\mu_n \ne 0$, then $|g_n + 1| \le \frac{4}{k|\mu_n|}$ and $|g_n| = 1$. Components with large $k|\mu_n|$ do not decay but almost change sign at every step.
5. (**Work per step**) Put $d_j = 1 + \tfrac{ik}{2}\bigl( \tfrac{1}{h^2} + V(x_j) \bigr)$, $e = -\tfrac{ik}{4h^2}$ and $F = \bigl( 1 - \tfrac{ik}{2}L_h \bigr)U^m$. With $p_1 = d_1$, $q_1 = F_1$ and $p_j = d_j - e^2/p_{j-1}$, $q_j = F_j - (e/p_{j-1})q_{j-1}$ for $2 \le j \le J - 1$ we have $\operatorname{Re} p_j \ge 1$ for all $j$. Then $U^{m+1}_{J-1} = q_{J-1}/p_{J-1}$ and $U^{m+1}_j = (q_j - eU^{m+1}_{j+1})/p_j$ for $j = J - 2, \dots, 1$. One step takes at most a constant multiple of $J$ arithmetic operations.
6. (**Time-dependent potential**) Let $V : [0, \ell] \times [0, T] \to \mathbb{R}$ and replace $V(x_j)$ in the $L_h$ of step $m$ by $V(x_j, t_m + \tfrac{k}{2})$. As long as $t_m \le T$, existence and uniqueness and the conservation of $\lVert U^m \rVert_h$ in (1)(i) remain true. If moreover (a)–(c) of (2) hold with this $V$, $|u| \le M_0$, $|\partial_tu| \le M_1$, and $V(x, \cdot)$ is twice differentiable with $|\partial_tV| \le N_1$ and $|\partial_t^2V| \le N_2$, then the error is at most
   $$
   \begin{aligned}
   \sqrt{\ell}\,t_m\Bigl( &\frac{k^2M_3}{12} + \frac{h^2M_4}{24} \\
   &+ \frac{k^2(2N_1M_1 + N_2M_0)}{8} \Bigr).
   \end{aligned}
   $$
7. (**Cubic nonlinearity**) Let $\kappa$ be real and let $U, U^+ \in \mathcal{V}_J^{\mathbb{C}}$ satisfy, for $1 \le j \le J - 1$,
   $$
   \begin{aligned}
   &i\,\frac{U^+_j - U_j}{k} = \Bigl( L_h\frac{U^+ + U}{2} \Bigr)_j \\
   &\quad + \kappa\,\frac{|U^+_j|^2 + |U_j|^2}{2}\cdot\frac{U^+_j + U_j}{2}.
   \end{aligned}
   $$
   Then $\lVert U^+ \rVert_h = \lVert U \rVert_h$, and $\langle L_hW, W \rangle_h + \tfrac{\kappa}{2}h\sum_{j=1}^{J-1}|W_j|^4$ has the same value for $W = U^+$ and $W = U$.
:::

## 직관

시계 여러 개가 저마다 다른 빠르기로 돈다고 합시다. 바늘의 길이는 변하지 않고 방향만 바뀝니다. 슈뢰딩거 방정식의 해도 그렇습니다. 에너지가 $\mu$인 성분은 크기가 그대로이고 위상이 시간 $k$ 동안 $k\mu$만큼 돕니다. 좋은 수치 방법은 두 가지를 해야 합니다. 바늘의 길이를 지키고, 도는 각을 맞혀야 합니다.

크랭크–니컬슨 방법은 앞의 것을 완전하게 합니다. 한 걸음에 곱해지는 수 $g$는 분자와 분모가 서로 켤레여서 절댓값이 꼭 $1$입니다. 걸음이 아무리 커도 그렇습니다. 그러나 도는 각은 $k\mu$가 아니라 $2\arctan\tfrac{k\mu}{2}$입니다. 이 각은 아무리 커도 반 바퀴를 넘지 못합니다. $k\mu$가 작으면 두 각이 거의 같고, 크면 전혀 다릅니다.

그래서 이 방법의 안정은 바늘의 길이, 곧 값의 제곱합으로 잰 안정입니다. 제곱합이 보존되는 것을 보고 계산이 맞았다고 판단하면 안 됩니다. 시계가 멈추지 않았다고 해서 시간이 맞는 것은 아닙니다.

(3)은 간격을 어떻게 고를지 알려 줍니다. 계산하려는 상태에 들어 있는 에너지가 $E$쯤, 운동량이 $p$쯤이면 $kE$와 $hp$가 모두 $1$보다 훨씬 작아야 합니다. 시간 $t$ 동안 쌓이는 위상의 오차는 $\tfrac{1}{12}k^2E^3t$와 $\tfrac{1}{24}h^2p^4t$쯤입니다. 에너지가 두 배이면 시각의 간격은 반보다 더 줄여야 합니다.

방법은 조금씩 고쳐 쓸 수 있습니다. 퍼텐셜이 시각에 따라 변하면 걸음의 가운데 시각에서 재고((6)), 비선형항은 앞뒤 시각의 크기를 평균하여 넣습니다((7)). (7)의 식은 걸음마다 비선형 연립방정식입니다. (7)은 그것을 푼 값이 있을 때 무엇이 보존되는지만 말하고, 언제 풀리는지와 오차가 얼마인지는 여기서 다루지 않습니다.

[[implicit-scheme-for-the-heat-equation|열방정식의 크랭크–니컬슨 차분법]]과 견주면 (4)가 눈에 띕니다. 열방정식에서는 참해의 거친 성분이 금세 사라지는데 이 방법이 그것을 천천히 지워서 탈입니다. 슈뢰딩거 방정식에서는 참해의 거친 성분도 사라지지 않습니다. 문제는 그 성분의 위상이 엉터리가 된다는 것입니다.

## 증명

:::idea
$L_h$는 $\langle \cdot, \cdot \rangle_h$에 대하여 대칭인 실행렬이므로 고유벡터로 나눌 수 있다. 보존은 식에 $U^{m+1} + U^m$과 $U^{m+1} - U^m$을 각각 짝지어 얻는다. 오차는 참해를 식에 넣었을 때의 나머지를 세고, 한 걸음이 크기를 늘리지 않는다는 것으로 더한다.
:::

:::hint
복소수 $z$의 크기를 어림하려면 $|\theta| = 1$인 $\theta$로 $|z| = \operatorname{Re}(\overline{\theta}z)$라 쓰라. 그러면 실숫값 함수의 어림을 쓸 수 있다.
:::

:::hint
$s(t + y) - s(t) - \tfrac{y}{2}(s'(t) + s'(t + y))$를 $y$로 두 번 미분해 보라.
:::

:::proof
**(1).** (ii) $W, Z \in \mathcal{V}_J$이면 [[leapfrog-scheme|파동방정식의 도약법]]의 (5)의 (i)에 의해
$$
\begin{aligned}
\langle L_hW, Z \rangle_h &= \frac{1}{2}\langle \mathsf{D}W, \mathsf{D}Z \rangle_{\mathsf{D}} \\
&\quad + h\sum_{j=1}^{J-1}V(x_j)W_jZ_j
\end{aligned}
$$
이고 이것은 $W$와 $Z$에 대하여 대칭이다. 따라서 $L_h$는 $\mathcal{V}_J$ 위의 [[self-adjoint-map|자기수반사상]]이고, [[spectral-theorem|실스펙트럼 정리]]의 (1)에 의해 고유벡터로 된 정규직교 기저 $Z^1, \dots, Z^{J-1}$이 있다. $\mathcal{V}_J^{\mathbb{C}}$의 원소는 실수부와 허수부가 $\mathcal{V}_J$에 들므로 이것은 $\mathcal{V}_J^{\mathbb{C}}$의 기저이기도 하고, 실수 벡터이므로 복소 내적으로도 정규직교이다.

같은 항목의 (6)의 사인 벡터 $s^n$은 $-\delta^2s^n = 4\sin^2\tfrac{n\pi}{2J}\,s^n$인 직교기저이므로 $W \in \mathcal{V}_J$에서
$$
\begin{aligned}
&\frac{2}{h^2}\sin^2\frac{\pi}{2J}\lVert W \rVert_h^2 \\
&\le \frac{1}{2}\lVert \mathsf{D}W \rVert_{\mathsf{D}}^2 \\
&\le \frac{2}{h^2}\cos^2\frac{\pi}{2J}\lVert W \rVert_h^2
\end{aligned}
$$
이다($\sin\tfrac{(J-1)\pi}{2J} = \cos\tfrac{\pi}{2J}$). $W = Z^n$으로 두면 $\mu_n$의 두 부등식이 나온다. $W = s^{J-1}$이면 가운데는 오른쪽과 같으므로 $\langle L_hW, W \rangle_h \ge \bigl( V_- + \tfrac{2}{h^2}\cos^2\tfrac{\pi}{2J} \bigr)\lVert W \rVert_h^2$이고, 왼쪽은 $\mu_{J-1}\lVert W \rVert_h^2$ 이하이다. $V = 0$이면 사인 벡터가 고유벡터이다.

(iii) $U^m = \sum_na_nZ^n$, $U^{m+1} = \sum_nb_nZ^n$으로 쓰면 방법의 식은 모든 $n$에서 $(1 + \tfrac{ik\mu_n}{2})b_n = (1 - \tfrac{ik\mu_n}{2})a_n$인 것과 같다. 왼쪽의 계수는 실수부가 $1$이어서 $0$이 아니므로 $b_n = g_na_n$으로 하나로 정해진다. 분자와 분모가 서로 켤레이므로 $|g_n| = 1$이다. (i) $\lVert U^m \rVert_h^2 = \sum_n|a_n|^2$, $\langle L_hU^m, U^m \rangle_h = \sum_n\mu_n|a_n|^2$이므로 보존된다.

**(2).** $v^m_j = u(x_j, t_m)$이라 하면 $v^m \in \mathcal{V}_J^{\mathbb{C}}$이다.
$$
\rho^m = i\,\frac{v^{m+1} - v^m}{k} - L_h\frac{v^{m+1} + v^m}{2}
$$
로 둔다. $|\rho^m_j| \le \tfrac{k^2M_3}{12} + \tfrac{h^2M_4}{24}$임을 보인다.

먼저 실함수 $s$가 $[t, t + k]$에서 세 번 미분가능하고 $|s'''| \le M$이면
$$
\begin{aligned}
&\Bigl| \frac{s(t + k) - s(t)}{k} \\
&\quad - \frac{s'(t) + s'(t + k)}{2} \Bigr| \le \frac{k^2M}{12}
\end{aligned}
$$
이다. $0 \le y \le k$에서 $E(y) = s(t + y) - s(t) - \tfrac{y}{2}(s'(t) + s'(t + y))$로 두면 $E(0) = E'(0) = 0$이고
$$
\begin{aligned}
&E'(y) = \tfrac{1}{2}(s'(t + y) - s'(t)) \\
&\quad - \tfrac{y}{2}s''(t + y), \\
&E''(y) = -\tfrac{y}{2}s'''(t + y)
\end{aligned}
$$
이다. $|E''(y)| \le \tfrac{1}{2}My$이므로 [[derivative-and-monotonicity|도함수의 부호와 단조성]]을 두 번 써서 $|E'(y)| \le \tfrac{1}{4}My^2$, $|E(y)| \le \tfrac{1}{12}My^3$을 얻는다. $y = k$로 두고 $k$로 나눈다.

값이 복소수인 $s$에서 $|s'''| \le M$이면 왼쪽의 절댓값 안의 복소수를 $z$라 하고 $|\theta| = 1$, $|z| = \operatorname{Re}(\overline{\theta}z)$인 $\theta$를 잡는다. 실함수 $\operatorname{Re}(\overline{\theta}s)$의 세 번째 도함수도 절댓값이 $M$ 이하이므로 같은 어림이 나온다. 같은 까닭으로 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (i)도 복소숫값 함수에 그대로 쓸 수 있다.

(다)에 의해 $\tfrac{i}{2}(\partial_tu(x_j, t_m) + \partial_tu(x_j, t_{m+1}))$은 $-\tfrac{1}{2}\partial_x^2u + Vu$의 두 시각의 값의 평균이고, $V$가 든 항은 $L_h$의 것과 같아 지워진다. 남는 것은 시각의 차분 몫의 오차 $\tfrac{k^2M_3}{12}$ 이하와, 이계도함수를 차분으로 바꾼 오차의 반 $\tfrac{1}{2} \cdot \tfrac{h^2M_4}{12}$ 이하이다.

$\eta^m = U^m - v^m$이면 $\eta^0 = 0$이고
$$
\begin{aligned}
&\Bigl( 1 + \frac{ik}{2}L_h \Bigr)\eta^{m+1} \\
&= \Bigl( 1 - \frac{ik}{2}L_h \Bigr)\eta^m + ik\rho^m
\end{aligned}
$$
이다. $|1 + \tfrac{ik\mu_n}{2}| \ge 1$이므로 $Z^n$의 계수마다 보면 $\lVert \eta^{m+1} \rVert_h \le \lVert \eta^m \rVert_h + k\lVert \rho^m \rVert_h$이다. $h(J - 1) \le \ell$이므로 $\lVert \rho^m \rVert_h \le \sqrt{\ell}\max_j|\rho^m_j|$이다. 더하면 (2)이다.

**(3).** (i) $y = \tfrac{k\mu_n}{2}$, $\alpha = \arctan y$이면 $1 + iy = \sqrt{1 + y^2}\exp(i\alpha)$이므로 $g_n = \exp(-2i\alpha)$이다([[integrals-of-real-rational-functions|아크탄젠트]]). $y \ge 0$에서 $y - \arctan y$는 $0$에서 $0$이고 도함수는 $\tfrac{y^2}{1 + y^2} \in [0, y^2]$이므로 $0 \le y - \arctan y \le \tfrac{1}{3}y^3$이다. $\arctan$는 홀함수이므로 $|\mu_n - \omega_n| = \tfrac{2}{k}|y - \arctan y| \le \tfrac{2}{3k} \cdot \tfrac{k^3|\mu_n|^3}{8}$이다.
(ii) $y \ge 0$에서 $y - \tfrac{1}{6}y^3 \le \sin y \le y$이다. $y^2 \le 6$이면 왼쪽이 $0$ 이상이므로 제곱하여 $\sin^2y \ge y^2 - \tfrac{1}{3}y^4$이고, $y^2 > 6$이면 오른쪽이 음수여서 역시 성립한다. $y = \tfrac{|p|h}{2}$로 두고 $\tfrac{2}{h^2}$를 곱한다.

**(4).** $g_n + 1 = \dfrac{2}{1 + ik\mu_n/2}$이고 분모의 절댓값은 $\tfrac{1}{2}k|\mu_n|$ 이상이다.

**(5).** $e^2 = -\tfrac{k^2}{16h^4}$이므로 $p_j = d_j + \tfrac{k^2}{16h^4p_{j-1}}$이다. $\operatorname{Re} d_j = 1$이고, $\operatorname{Re} p_{j-1} > 0$이면 $\operatorname{Re}(1/p_{j-1}) > 0$이다. 귀납으로 $\operatorname{Re} p_j \ge 1$이므로 $0$으로 나누는 일이 없다. 연립방정식의 $j$번째 식은 $eU^{m+1}_{j-1} + d_jU^{m+1}_j + eU^{m+1}_{j+1} = F_j$이고, $j - 1$번째 식에서 얻은 $p_{j-1}U^{m+1}_{j-1} + eU^{m+1}_j = q_{j-1}$의 $e/p_{j-1}$배를 빼면 $p_jU^{m+1}_j + eU^{m+1}_{j+1} = q_j$이다. 마지막 식에서는 $U^{m+1}_J = 0$이다. 걸음마다 번호 하나에 드는 연산의 수가 일정하다.

**(6).** 걸음마다 (1)의 (iii)이 그 걸음의 $L_h$로 성립하므로 하나뿐인 값이 있고 노름이 보존된다. 오차에서는 (2)의 $\rho^m$에 더해지는 항만 세면 된다. $x = x_j$를 고정하고 $a(t) = V(x, t)$, $c = t_m + \tfrac{k}{2}$, $a_0 = a(t_m)$, $a_1 = a(t_{m+1})$, $u_0 = u(x, t_m)$, $u_1 = u(x, t_{m+1})$로 쓰면 더해지는 항은
$$
\begin{aligned}
&\frac{a_0u_0 + a_1u_1}{2} - a(c)\frac{u_0 + u_1}{2} \\
&= \frac{(a_0 - a(c))u_0 + (a_1 - a(c))u_1}{2}
\end{aligned}
$$
이다. [[taylor-theorem|테일러 정리]]에 의해 $a_0 - a(c) = -\tfrac{k}{2}a'(c) + r_0$, $a_1 - a(c) = \tfrac{k}{2}a'(c) + r_1$이고 $|r_0|, |r_1| \le \tfrac{1}{8}k^2N_2$이다. 따라서 이 항은 $\tfrac{k}{4}a'(c)(u_1 - u_0) + \tfrac{1}{2}(r_0u_0 + r_1u_1)$이다. [[mean-value-theorem|평균값 정리]]와 (2)의 $\theta$를 쓰는 방법으로 $|u_1 - u_0| \le kM_1$이므로 크기는 $\tfrac{1}{4}k^2N_1M_1 + \tfrac{1}{8}k^2N_2M_0$ 이하이다.

**(7).** $Y = \tfrac{1}{2}(U^+ + U)$, $b_j = \tfrac{\kappa}{2}(|U^+_j|^2 + |U_j|^2)$이라 하면 식은 $\tfrac{i}{k}(U^+ - U) = L_hY + bY$이다. $Y$와 짝지으면 오른쪽은 실수이고, 왼쪽의 허수부는 $\tfrac{1}{2k}\operatorname{Re}\langle U^+ - U, U^+ + U \rangle_h = \tfrac{1}{2k}(\lVert U^+ \rVert_h^2 - \lVert U \rVert_h^2)$이다. 따라서 이것은 $0$이다. $U^+ - U$와 짝지으면 왼쪽의 실수부는 $0$이고 오른쪽의 실수부는
$$
\begin{aligned}
&\tfrac{1}{2}\bigl( \langle L_hU^+, U^+ \rangle_h - \langle L_hU, U \rangle_h \bigr) \\
&+ \frac{\kappa h}{4}\sum_{j=1}^{J-1}(|U^+_j|^2 + |U_j|^2) \\
&\qquad \cdot (|U^+_j|^2 - |U_j|^2)
\end{aligned}
$$
이다. 마지막 합은 $|U^+_j|^4 - |U_j|^4$의 합이므로 두 배 하면 (7)의 둘째 말이다.
:::

## 예시와 반례

:::example[두 사인파를 더한 해에서 상한과 실제 오차]
$\ell = 1$, $V = 0$이고
$$
\begin{aligned}
u(x, t) = &\exp\bigl( -\tfrac{i}{2}\pi^2t \bigr)\sin(\pi x) \\
&+ \exp(-2i\pi^2t)\sin(2\pi x)
\end{aligned}
$$
라 합시다. $M_3 = (\tfrac{1}{2}\pi^2)^3 + (2\pi^2)^3$, $M_4 = 17\pi^4$으로 둘 수 있습니다. $t = 0.5$까지 걸음 $2J$번으로 갑니다.

| $J$ | 오차 | (2)의 상한 |
|---|---|---|
| $20$ | $9.15 \times 10^{-2}$ | $1.37 \times 10^{-1}$ |
| $40$ | $2.31 \times 10^{-2}$ | $3.43 \times 10^{-2}$ |
| $80$ | $5.80 \times 10^{-3}$ | $8.57 \times 10^{-3}$ |
| $160$ | $1.45 \times 10^{-3}$ | $2.14 \times 10^{-3}$ |

두 간격을 반으로 줄일 때마다 오차가 $4$분의 $1$이 됩니다. 제곱합은 어느 계산에서도 반올림 오차($10^{-13}$ 아래)만큼만 변했습니다. 첫 줄의 $9\%$나 되는 오차는 제곱합으로는 보이지 않습니다.
:::

:::example[위상만 틀리는 계산]
$\ell = 1$, $V = 0$, $J = 160$이고 $U^0_j = \sin(\pi x_j)$에서 시작합니다. 참해는 시각 $1$까지 위상이 $\tfrac{1}{2}\pi^2 \approx 4.935$만큼 돕니다.

| 걸음 수 | $k\mu_1$ | 방법이 돈 위상 | 상대오차 |
|---|---|---|---|
| $1$ | $4.935$ | $2.372$ | $1.917$ |
| $2$ | $2.467$ | $3.559$ | $1.270$ |
| $5$ | $0.987$ | $4.584$ | $0.349$ |
| $20$ | $0.247$ | $4.910$ | $0.025$ |
| $100$ | $0.049$ | $4.934$ | $0.001$ |

한 걸음에 가면 제곱합은 맞지만 답의 부호가 거의 반대입니다. 상대오차의 가장 큰 값은 $2$이므로 $1.917$은 거의 가장 나쁜 답입니다. 걸음 다섯 번이면 $k\mu_1$이 약 $1$인데도 상대오차가 $35\%$입니다.
:::

:::counterexample[끊어진 초깃값]
$\ell = 1$, $V = 0$, $J = 400$이고 $|x_j - \tfrac{1}{2}| < \tfrac{1}{4}$에서 $1$, 나머지에서 $0$인 값에서 시작해 $t = 0.1$까지 갑니다. 같은 격자에서 시각을 정확히 푼 값과 견준 상대오차를, $\sin^3(\pi x)$에서 시작할 때의 것과 나란히 적습니다.

| 걸음 수 | 끊어진 초깃값 | $\sin^3(\pi x)$ |
|---|---|---|
| $10$ | $0.374$ | $0.022$ |
| $40$ | $0.352$ | $0.001$ |
| $160$ | $0.292$ | $0.001$ 미만 |
| $640$ | $0.225$ | $0.001$ 미만 |

걸음을 $64$배로 늘려도 끊어진 초깃값의 오차는 반도 줄지 않습니다. 이 초깃값에는 에너지가 큰 성분이 천천히 줄며 끝없이 들어 있습니다. $k\mu_n$이 큰 성분마다 (4)의 일이 생기고, 그 성분들은 사라지지 않습니다. 그래도 제곱합은 $10^{-12}$까지 맞습니다. (2)는 이 초깃값에 쓸 수 없습니다. 상수 $M_3$, $M_4$가 없기 때문입니다.
:::

## 확인 질문

:::check[$V$에 상수 $c$를 더하면 참해는 $\exp(-ict)$만큼 곱해질 뿐이다. 크랭크–니컬슨 방법의 값도 그런가?]
아닙니다. 고윳값이 모두 $c$만큼 커지고 한 걸음의 위상은 $2\arctan\tfrac{k(\mu_n + c)}{2}$가 됩니다. 이 각은 $2\arctan\tfrac{k\mu_n}{2}$에 $n$과 무관한 수를 더한 것이 아니므로 성분 사이의 위상 차가 달라집니다. 그래서 계산하기 전에 퍼텐셜에서 평균 에너지쯤 되는 상수를 빼 두면 $|\mu_n|$이 작아져 (3)의 오차가 줄어듭니다.
:::

:::check[(6)에서 퍼텐셜이 시각에 따라 변하면 $\langle L_hU^m, U^m \rangle_h$도 보존되는가?]
보존되지 않을 수 있습니다. 걸음마다 $L_h$가 달라지기 때문입니다. 예를 들어 $V(x, t) = t$이면 $m$번째 걸음의 $L_h$로 잰 값은 걸음마다 $k\lVert U^0 \rVert_h^2$만큼 커집니다. 참해에서도 에너지는 보존되지 않습니다.
:::
