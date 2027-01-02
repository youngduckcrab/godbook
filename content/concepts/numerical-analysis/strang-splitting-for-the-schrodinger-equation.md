---
title: 스트랭 분해 방법
title_en: Strang Splitting for the Schrödinger Equation
aliases: [스트랭 분해, 리–트로터 분해, 분할 단계 푸리에 방법, 퍼텐셜과 운동에너지를 나누는 방법, Strang splitting, Lie–Trotter splitting, split-step Fourier method]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M70", "35Q41"]
level: grad
summary: "운동에너지만 있는 방정식과 퍼텐셜만 있는 방정식은 각각 정확히 풀린다. 둘을 짧은 시간씩 번갈아 푸는 리 분해와 스트랭 분해의 절차와 쓸 수 있는 때를 적고, 원 위에서 오차가 걸음의 일차와 이차로 줄어든다는 것을 교환자로 증명한다. 점에서의 값과 푸리에 변환만 쓰는 완전한 계산 방법의 오차도 어림하고, 퍼텐셜이 끊어지면 이차가 무너지는 것을 계산으로 본다."
requires: [absolute-value, exponential-function, taylor-theorem, modulus-of-complex-number, complex-exponential-function, complex-inner-product-space, complex-cauchy-schwarz-inequality, unitary-map, hilbert-space, bounded-linear-operator, uniform-limit-of-continuous-maps, integral-of-a-banach-valued-function, gronwall-inequality, complex-l2-and-sobolev-spaces, convergence-of-the-theta-scheme, periodic-sobolev-spaces-and-trigonometric-interpolation]
proof: full
sources:
  - ref: blanes-casas-murua-splitting-methods
    loc: "1.6절 The time-dependent Schrödinger equation, 식 (1.40)–(1.45), p.18–20; 6.3절 Schrödinger equations, 식 (6.22)–(6.23), p.95–96; 1.3절, 식 (1.18), p.8"
    checked: original
    note: "주기 구간에서 퍼텐셜은 점에서 곱하고 운동에너지는 푸리에 변환 사이에서 곱하는 절차와 식 (1.45)의 스트랭 분해가 이 항목의 것과 같다. 식 (1.44)의 리 분해는 두 지수를 곱하는 순서가 이 항목과 반대이다. 유니터리이고 시간에 대칭이라는 것은 p.19 에 말로 있다. (5)의 둘째 교환자는 p.18 의 계산과 같다. p.95 는 지수의 곱을 작용소의 노름으로 어림하는 식 (6.22)가 점이 많을 때 쓸모없다고 설명하고, 퍼텐셜이 다섯 번 연속미분가능할 때의 오차 어림 (6.23)을 다른 논문에서 인용해 진술만 적는다. 매끄러움이 모자라면 차수가 떨어진다는 것도 같은 절에 있고(p.96), 반례 '끊어진 퍼텐셜'은 이것과 같은 발상이다. 리 분해와 스트랭 분해가 서로 켤레라는 것은 식 (1.18)(p.8)에 있고, 두 분해의 사이를 묻는 확인 질문이 같은 관계를 쓴다. (1)–(4)의 증명과 상수는 이 사이트에서 썼고, 퍼텐셜은 네 번 연속미분가능하다고만 가정한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbf{L}^2_{\mathrm{per}}$, $\mathbf{H}^s_{\mathrm{per}}$, $\lVert \cdot \rVert_s$, $\mathsf{D}$, $U_0(t)$, $\mathcal{T}_M$, $P_M$, $I_M$, $N = 2M + 1$, $x_j$는 [[periodic-sobolev-spaces-and-trigonometric-interpolation|주기적 소볼레프 공간과 삼각다항식 보간]]의 것이다. $V : \mathbb{R} \to \mathbb{R}$는 $2\pi$-주기이고 [[decay-of-fourier-coefficients|4번 연속미분가능]]하며, $0 \le j \le 4$에서 $|V^{(j)}| \le V_j$이다. $A = -\tfrac{1}{2}\mathsf{D}^2$이고 $B$는 $V$를 곱하는 작용소이다. 원 위의 방정식 $i\partial_tu = -\tfrac{1}{2}\partial_x^2u + Vu$, 곧 $iu' = (A + B)u$를 생각한다.

**쓸 수 있는 때.** 방정식의 오른쪽이 두 부분의 합이고, 한 부분씩만 있는 방정식은 정확히 그리고 싸게 풀릴 때. $iu' = Au$의 해는 계수마다 $\exp(-\tfrac{i}{2}\nu^2t)$를, $iu' = Bu$의 해는 점마다 $\exp(-itV(x))$를 곱한 것이다. 해가 걸음 동안 영역의 끝에 닿지 않으면 직선 위의 방정식도 긴 원에 옮겨 쓸 수 있다.

**두 분해.** $k > 0$이고 $E(t)$가 $\exp(-itV)$를 곱하는 작용소일 때
$$
\begin{aligned}
L_k &= E(k)U_0(k), \\
S_k &= E(\tfrac{k}{2})U_0(k)E(\tfrac{k}{2})
\end{aligned}
$$
를 각각 걸음 $k$의 **리 분해**(Lie splitting), **스트랭 분해**(Strang splitting)라 한다.

**절차.** 점 $x_0, \dots, x_{N-1}$에서의 값을 들고 있다. 한 걸음은 다음과 같다.

1. 점마다 $\exp(-\tfrac{i}{2}kV(x_j))$를 곱한다.
2. 이산 푸리에 변환으로 계수를 얻어 $|\nu| \le M$마다 $\exp(-\tfrac{i}{2}\nu^2k)$를 곱하고, 역변환으로 점의 값을 얻는다.
3. 점마다 $\exp(-\tfrac{i}{2}kV(x_j))$를 곱한다.

이 한 걸음은 $\mathcal{T}_M$ 위의 작용소 $S_{k,M}w = I_M\bigl( E(\tfrac{k}{2})U_0(k)I_M(E(\tfrac{k}{2})w) \bigr)$이다. 이어지는 걸음의 단계 3과 단계 1은 하나로 묶을 수 있다.

**안 되는 때.** 두 부분이 따로 정확히 풀리지 않으면 쓸 수 없다. $V$가 매끄럽지 않으면 아래의 어림이 성립하지 않고 실제로 차수가 떨어질 수 있다. $V$와 그 도함수가 크거나 시간이 길어 아래 어림의 오른쪽이 $\lVert u_0 \rVert$보다 작지 않으면 어림은 아무것도 알려 주지 않는다.

**정리.** 다음이 성립한다. $n$은 $0$ 이상인 정수이고 $\mathsf{K}_m = \sum_{j=0}^{m}\binom{m}{j}V_j$이다.

1. (참해와 유니터리)
   - (i) $u_0 \in \mathbf{L}^2_{\mathrm{per}}$마다 모든 실수 $t$에서
     $$
     \begin{aligned}
     &u(t) = U_0(t)u_0 \\
     &\ - i\int_0^tU_0(t - s)Bu(s)\,ds
     \end{aligned}
     $$
     인 연속함수 $u : \mathbb{R} \to \mathbf{L}^2_{\mathrm{per}}$가 정확히 하나 있다. $U(t)u_0 = u(t)$로 두면 $U(t)$는 $\mathbf{L}^2_{\mathrm{per}}$를 자신 위로 보내는 유니터리 사상이고 $U(t + t') = U(t)U(t')$이다.
   - (ii) $1 \le m \le 4$이고 $u_0 \in \mathbf{H}^m_{\mathrm{per}}$이면 $U(\cdot)u_0$은 $\mathbf{H}^m_{\mathrm{per}}$의 값을 갖는 연속함수이고 $\lVert U(t)u_0 \rVert_m \le \exp(\mathsf{K}_m|t|)\lVert u_0 \rVert_m$이다. $m \ge 2$이면 $\mathbf{L}^2_{\mathrm{per}}$의 노름으로 미분가능하고 $iu' = Au + Bu$이다.
   - (iii) $L_k$와 $S_k$는 $\mathbf{L}^2_{\mathrm{per}}$를 자신 위로 보내는 유니터리 사상이다. $S_k$의 역은 식에서 $k$를 $-k$로 바꾼 것이다. $V$가 상수함수이면 $L_k = S_k = U(k)$이다.
2. (**리 분해의 오차**) $u_0 \in \mathbf{H}^1_{\mathrm{per}}$이고 $t = nk$이면
   $$
   \begin{aligned}
   &\lVert L_k^nu_0 - U(t)u_0 \rVert \\
   &\quad \le \alpha_1\exp(\mathsf{K}_1t)\,tk\,\lVert u_0 \rVert_1, \\
   &\alpha_1 = V_0^2 + \frac{V_1}{2} + \frac{V_2}{4}
   \end{aligned}
   $$
   이다.
3. (**스트랭 분해의 오차**) $u_0 \in \mathbf{H}^2_{\mathrm{per}}$이고 $t = nk$이면
   $$
   \begin{aligned}
   &\lVert S_k^nu_0 - U(t)u_0 \rVert \\
   &\quad \le \alpha_2\exp(\mathsf{K}_2t)\,tk^2\,\lVert u_0 \rVert_2, \\
   &\alpha_2 = \frac{V_0^3}{3} + \frac{V_2 + V_3 + V_4/4}{12} \\
   &\qquad + \frac{5}{12}(V_0 + V_1)\Bigl( V_1 + \frac{V_2}{2} \Bigr)
   \end{aligned}
   $$
   이다.
4. (**자리까지 바꾼 방법**) $S_{k,M}$은 $\mathcal{T}_M$을 자신 위로 보내는 유니터리 사상이다. $m \in \{2, 3, 4\}$이고 $T > 0$이면 $V$, $T$, $m$에만 의존하는 실수 $C$가 있어, $nk \le T$인 모든 $k > 0$과 $n \ge 1$, 모든 $M \ge 0$과 $u_0 \in \mathbf{H}^m_{\mathrm{per}}$에서
   $$
   \begin{aligned}
   &\lVert S_{k,M}^nI_Mu_0 - U(nk)u_0 \rVert \\
   &\quad \le C\bigl( k^2 + (M + 1)^{-m} \bigr)\lVert u_0 \rVert_m
   \end{aligned}
   $$
   이다.
5. (**교환자**) $[A, B] = AB - BA$처럼 쓴다. $f \in \mathbf{H}^2_{\mathrm{per}}$이면
   $$
   \begin{aligned}
   [A, B]f &= -V'\mathsf{D}f - \tfrac{1}{2}V''f, \\
   [B, [A, B]]f &= (V')^2f
   \end{aligned}
   $$
   이고, $f \in \mathbf{H}^4_{\mathrm{per}}$이면 $[A, [A, B]]f = V''\mathsf{D}^2f + V'''\mathsf{D}f + \tfrac{1}{4}V^{(4)}f$이다.
:::

:::english
Let $\mathbf{L}^2_{\mathrm{per}}$, $\mathbf{H}^s_{\mathrm{per}}$, $\lVert \cdot \rVert_s$, $\mathsf{D}$, $U_0(t)$, $\mathcal{T}_M$, $P_M$, $I_M$, $N = 2M + 1$ and $x_j$ be as in the entry on periodic Sobolev spaces and trigonometric interpolation. Let $V : \mathbb{R} \to \mathbb{R}$ be $2\pi$-periodic and four times continuously differentiable with $|V^{(j)}| \le V_j$ for $0 \le j \le 4$. Put $A = -\tfrac{1}{2}\mathsf{D}^2$ and let $B$ be multiplication by $V$. We consider $i\partial_tu = -\tfrac{1}{2}\partial_x^2u + Vu$ on the circle, that is $iu' = (A + B)u$.

**When to use it.** When the right-hand side is a sum of two parts and the equation with only one part can be solved exactly and cheaply. The solution of $iu' = Au$ multiplies each coefficient by $\exp(-\tfrac{i}{2}\nu^2t)$, and that of $iu' = Bu$ multiplies each point value by $\exp(-itV(x))$. An equation on the line can be moved to a long circle as long as the solution does not reach the ends.

**The two splittings.** For $k > 0$ and $E(t)$ = multiplication by $\exp(-itV)$, the operators $L_k = E(k)U_0(k)$ and $S_k = E(\tfrac{k}{2})U_0(k)E(\tfrac{k}{2})$ are the **Lie splitting** and the **Strang splitting** with step $k$.

**Procedure.** Keep the values at $x_0, \dots, x_{N-1}$. One step: (a) multiply by $\exp(-\tfrac{i}{2}kV(x_j))$ at each point; (b) take the discrete Fourier transform, multiply the coefficient with index $\nu$, $|\nu| \le M$, by $\exp(-\tfrac{i}{2}\nu^2k)$ and transform back; (c) multiply by $\exp(-\tfrac{i}{2}kV(x_j))$ at each point. This is the operator $S_{k,M}w = I_M\bigl( E(\tfrac{k}{2})U_0(k)I_M(E(\tfrac{k}{2})w) \bigr)$ on $\mathcal{T}_M$. Step (c) and the next step (a) can be merged.

**Where it fails.** It cannot be used if the two parts are not exactly solvable separately. If $V$ is not smooth, the estimates below do not hold and the order may really drop. If $V$ and its derivatives are so large or the time is so long that the right sides below are not smaller than $\lVert u_0 \rVert$, the estimates say nothing.

**Theorem.** The following hold, where $n \ge 0$ is an integer and $\mathsf{K}_m = \sum_{j=0}^{m}\binom{m}{j}V_j$.

1. (The exact solution; unitarity)
   - (i) For each $u_0 \in \mathbf{L}^2_{\mathrm{per}}$ there is exactly one continuous $u : \mathbb{R} \to \mathbf{L}^2_{\mathrm{per}}$ with $u(t) = U_0(t)u_0 - i\int_0^tU_0(t - s)Bu(s)\,ds$ for all real $t$. Writing $U(t)u_0 = u(t)$, each $U(t)$ is a unitary map of $\mathbf{L}^2_{\mathrm{per}}$ onto itself and $U(t + t') = U(t)U(t')$.
   - (ii) If $1 \le m \le 4$ and $u_0 \in \mathbf{H}^m_{\mathrm{per}}$, then $U(\cdot)u_0$ is continuous into $\mathbf{H}^m_{\mathrm{per}}$ and $\lVert U(t)u_0 \rVert_m \le \exp(\mathsf{K}_m|t|)\lVert u_0 \rVert_m$. If $m \ge 2$, it is differentiable in the norm of $\mathbf{L}^2_{\mathrm{per}}$ and $iu' = Au + Bu$.
   - (iii) $L_k$ and $S_k$ are unitary maps of $\mathbf{L}^2_{\mathrm{per}}$ onto itself. The inverse of $S_k$ is obtained by replacing $k$ by $-k$. If $V$ is constant, then $L_k = S_k = U(k)$.
2. (**Error of Lie splitting**) If $u_0 \in \mathbf{H}^1_{\mathrm{per}}$ and $t = nk$, then $\lVert L_k^nu_0 - U(t)u_0 \rVert \le \alpha_1\exp(\mathsf{K}_1t)\,tk\,\lVert u_0 \rVert_1$ with $\alpha_1 = V_0^2 + \frac{V_1}{2} + \frac{V_2}{4}$.
3. (**Error of Strang splitting**) If $u_0 \in \mathbf{H}^2_{\mathrm{per}}$ and $t = nk$, then $\lVert S_k^nu_0 - U(t)u_0 \rVert \le \alpha_2\exp(\mathsf{K}_2t)\,tk^2\,\lVert u_0 \rVert_2$ with $\alpha_2 = \frac{V_0^3}{3} + \frac{1}{12}\bigl( V_2 + V_3 + \frac{V_4}{4} \bigr) + \frac{5}{12}(V_0 + V_1)\bigl( V_1 + \frac{V_2}{2} \bigr)$.
4. (**The fully discrete method**) $S_{k,M}$ is a unitary map of $\mathcal{T}_M$ onto itself. For $m \in \{2, 3, 4\}$ and $T > 0$ there is a real number $C$ depending only on $V$, $T$ and $m$ such that $\lVert S_{k,M}^nI_Mu_0 - U(nk)u_0 \rVert \le C\bigl( k^2 + (M + 1)^{-m} \bigr)\lVert u_0 \rVert_m$ for all $k > 0$ and $n \ge 1$ with $nk \le T$, all $M \ge 0$ and all $u_0 \in \mathbf{H}^m_{\mathrm{per}}$.
5. (**Commutators**) Write $[A, B] = AB - BA$ and so on. For $f \in \mathbf{H}^2_{\mathrm{per}}$, $[A, B]f = -V'\mathsf{D}f - \tfrac{1}{2}V''f$ and $[B, [A, B]]f = (V')^2f$. For $f \in \mathbf{H}^4_{\mathrm{per}}$, $[A, [A, B]]f = V''\mathsf{D}^2f + V'''\mathsf{D}f + \tfrac{1}{4}V^{(4)}f$.
:::

## 직관

비탈진 얼음판에서 공이 구르는 것을 흉내 낸다고 합시다. 공은 앞으로 나아가면서 동시에 비탈 때문에 방향이 바뀝니다. 이것을 짧은 순간으로 나누어, 잠깐은 방향을 그대로 두고 나아가기만 하고, 잠깐은 제자리에서 방향만 바꾸게 합니다. 순간이 짧으면 두 동작을 번갈아 한 것과 동시에 한 것이 거의 같습니다. 분해 방법이 하는 일입니다.

나누는 까닭은 따로 하면 둘 다 쉽기 때문입니다. 나아가는 일은 주파수마다 위상을 돌리는 것이고, 방향을 바꾸는 일은 점마다 위상을 돌리는 것입니다. 한쪽은 계수에서, 다른 쪽은 값에서 쉽습니다. 둘 사이를 오가는 데는 빠른 푸리에 변환을 씁니다.

오차는 순서를 바꾸면 결과가 달라지는 만큼 생깁니다. 나아간 뒤 방향을 바꾼 것과 방향을 바꾼 뒤 나아간 것의 차이가 교환자 $[A, B]$입니다. (5)를 보면 $A$에는 미분이 두 번 있지만 교환자에는 한 번만 있습니다. 그래서 오차의 상수에 격자의 가장 높은 주파수가 들어오지 않습니다. 작용소의 크기만으로 어림하면 $\nu^2$이 들어와 쓸모없는 어림이 됩니다.

리 분해는 나아간 다음 방향을 바꿉니다. 늘 같은 순서이므로 어긋남이 한쪽으로 쌓입니다. 스트랭 분해는 방향을 반만 바꾸고, 나아가고, 나머지 반을 바꿉니다. 앞뒤가 대칭이라서 일차의 어긋남이 지워집니다. 이어지는 반걸음끼리 묶으면 일의 양은 리 분해와 거의 같습니다. 그래서 둘 가운데서는 거의 언제나 스트랭 분해를 씁니다.

$L_k$와 $S_k$는 [[crank-nicolson-for-the-schrodinger-equation|크랭크–니컬슨 방법]]처럼 노름을 보존합니다. 그 방법에서처럼 노름의 보존은 답이 맞다는 증거가 아닙니다. 걸음을 반으로 줄여 답이 얼마나 변하는지를 보아야 합니다.

## 증명

:::idea
참해를 적분방정식으로 두 번 되풀이해 펼치고, 분해도 $B$에 대하여 같은 차수까지 펼친다. 일차항의 차는 적분과 사다리꼴 공식의 차이므로 교환자로, 이차항의 차는 삼각형 위의 적분과 꼭짓점 값의 평균의 차이므로 역시 교환자로 어림된다. 한 걸음의 오차를 유니터리 성질로 더한다.
:::

:::hint
$F(s) = U_0(k - s)BU_0(s)u_0$의 도함수는 $iU_0(k - s)[A, B]U_0(s)u_0$이다.
:::

:::hint
$w(t) = U_0(-t)U(t)u_0$은 미분가능하고, $w'$은 유계인 대칭작용소를 $w$에 쓴 것의 $-i$배이다.
:::

:::hint
(4)에서는 $w \in \mathcal{T}_M$이면 $I_Mw = w$이므로 $I_M(E(\tfrac{k}{2})w) - E(\tfrac{k}{2})w = (I_M - 1)\bigl( (E(\tfrac{k}{2}) - 1)w \bigr)$이다. 여기에 $k$가 하나 들어 있다.
:::

:::proof
주기적 소볼레프 공간과 삼각다항식 보간 항목을 (가)라 부른다. (가)의 (3)의 (ii)에 의해 $0 \le m \le 4$에서 $\lVert Bf \rVert_m \le \mathsf{K}_m\lVert f \rVert_m$이다($m = 0$이면 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (7)). $V$가 실숫값이므로 $\langle Bf, g \rangle = \langle f, Bg \rangle$이다.

**(5).** (가)의 (3)의 (ii)를 두 번 쓰면 $\mathsf{D}^2(Vf) = V\mathsf{D}^2f + 2V'\mathsf{D}f + V''f$이다. $-\tfrac{1}{2}$을 곱하고 $BAf$를 빼면 첫 식이다. $\mathsf{D}(Vf) = V\mathsf{D}f + V'f$이므로 $B[A, B]f - [A, B]Bf = -VV'\mathsf{D}f + V'(V\mathsf{D}f + V'f) = (V')^2f$이다. $f \in \mathbf{H}^4_{\mathrm{per}}$이면
$$
\begin{aligned}
&[A, [A, B]]f \\
&= \tfrac{1}{2}\bigl( 2V''\mathsf{D} + V''' \bigr)\mathsf{D}f \\
&\quad + \tfrac{1}{4}\bigl( 2V'''\mathsf{D} + V^{(4)} \bigr)f
\end{aligned}
$$
이다. 첫 줄은 $-\tfrac{1}{2}\mathsf{D}^2$과 $-V'\mathsf{D}$의, 둘째 줄은 $-\tfrac{1}{2}\mathsf{D}^2$과 $-\tfrac{1}{2}V''$의 교환자이다. 정리하면 진술의 식이다. 따라서
$$
\begin{aligned}
\lVert [A, B]f \rVert &\le \beta\lVert f \rVert_1, \\
\lVert [A, [A, B]]f \rVert &\le \gamma\lVert f \rVert_2, \\
\beta &= V_1 + \tfrac{1}{2}V_2, \\
\gamma &= V_2 + V_3 + \tfrac{1}{4}V_4
\end{aligned}
\quad (*)
$$
이다. 오른쪽의 식은 각각 $f \in \mathbf{H}^1_{\mathrm{per}}$, $f \in \mathbf{H}^2_{\mathrm{per}}$에서도 뜻이 있다.

**(1).** $0 \le m \le 4$이고 $X = \mathbf{H}^m_{\mathrm{per}}$라 하자. $g : \mathbb{R} \to X$가 연속이면 (가)의 (4)의 (i)에 의해 $U_0(-s)g(s)$도 $s$에 대하여 연속이고, $\int_0^tU_0(t - s)g(s)\,ds = U_0(t)\int_0^tU_0(-s)g(s)\,ds$도 $t$에 대하여 연속이다. $v_0(t) = U_0(t)u_0$으로 시작해
$$
\begin{aligned}
&v_{n+1}(t) = U_0(t)u_0 \\
&\quad - i\int_0^tU_0(t - s)Bv_n(s)\,ds
\end{aligned}
$$
로 두면 귀납으로 $\lVert v_{n+1}(t) - v_n(t) \rVert_m \le \tfrac{(\mathsf{K}_m|t|)^{n+1}}{(n+1)!}\lVert u_0 \rVert_m$이다. 따라서 $(v_n)$은 유계구간마다 고르게 $X$의 연속함수 $u$로 수렴하고([[hilbert-space|완비성]]과 [[uniform-limit-of-continuous-maps|고른 극한의 연속]]), 극한을 잡으면 $u$는 적분방정식을 만족한다. $\mathbf{L}^2_{\mathrm{per}}$의 두 해의 차 $d$는 $\lVert d(t) \rVert \le V_0\bigl| \int_0^t\lVert d(s) \rVert\,ds \bigr|$이므로 [[gronwall-inequality|그론월 부등식]]의 (3)에 의해 $0$이다. 그러므로 $X$에서 만든 해와 $\mathbf{L}^2_{\mathrm{per}}$에서 만든 해는 같고, 같은 부등식을 $\lVert u(t) \rVert_m \le \lVert u_0 \rVert_m + \mathsf{K}_m\bigl| \int_0^t\lVert u \rVert_m \bigr|$에 쓰면 (ii)의 어림이다.

$w(t) = U_0(-t)u(t) = u_0 - i\int_0^tU_0(-s)Bu(s)\,ds$는 [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 (3)의 (i)에 의해 미분가능하고 $w'(t) = -iU_0(-t)BU_0(t)w(t)$이다. $U_0(-t)BU_0(t)$는 대칭이므로 $\tfrac{d}{dt}\lVert w \rVert^2 = 2\operatorname{Re}\langle w', w \rangle = 0$이고 $\lVert u(t) \rVert = \lVert w(t) \rVert = \lVert u_0 \rVert$이다. $t'$을 고정하고 적분을 $t'$에서 나누면 $t$에서의 값이 $u(t + t')$인 함수는 $u(t')$에서 시작하는 적분방정식을 만족한다. 유일성에서 $U(t + t') = U(t)U(t')$이고, $U(-t)$가 역이다. 선형인 것도 유일성에서 나온다.

$m \ge 2$이면 $w(t) \in \mathbf{H}^2_{\mathrm{per}}$이고
$$
\begin{aligned}
&\frac{u(t + \tau) - u(t)}{\tau} \\
&= U_0(t + \tau)\frac{w(t + \tau) - w(t)}{\tau} \\
&\quad + \frac{U_0(t + \tau) - U_0(t)}{\tau}w(t)
\end{aligned}
$$
이다. $\tau \to 0$이면 첫 항은 $U_0(t)w'(t) = -iBu(t)$로, 둘째 항은 (가)의 (4)의 (ii)에 의해 $-iAu(t)$로 수렴한다.

(iii) $|\exp(-itV)| = 1$이므로 $E(t)$는 유니터리이고 $E(-t)$가 역이다. $S_k$의 역은 $E(-\tfrac{k}{2})U_0(-k)E(-\tfrac{k}{2})$이다. $V = c$이면 세 작용소 모두 $\exp(-ick)U_0(k)$이다. 이것이 적분방정식을 만족하는 것은 (ii)의 계산을 거꾸로 하면 나온다.

**교환자로 어림하기.** $a$가 실수이고 $f \in \mathbf{H}^1_{\mathrm{per}}$, $\Phi(s) = U_0(a - s)BU_0(s)f$이면
$$
\begin{aligned}
&\lVert \Phi(s) - \Phi(s') \rVert \\
&\quad \le \beta|s - s'|\lVert f \rVert_1
\end{aligned}
\quad (**)
$$
이다. $f \in \mathbf{H}^2_{\mathrm{per}}$이면 위와 같은 곱의 미분으로 $\Phi' = iU_0(a - s)[A, B]U_0(s)f$이고 이것은 $s$에 대하여 연속이므로 $(*)$와 미적분학의 기본정리에서 나온다. 일반의 $f$에는 $P_Mf$로 쓰고 $M \to \infty$로 보낸다.

**(2).** $u_0 \in \mathbf{H}^1_{\mathrm{per}}$, $F(s) = U_0(k - s)BU_0(s)u_0$이라 하자. 실수 $y$에서 $|\exp(-iy) - 1 + iy| \le \tfrac{1}{2}y^2$이므로 $L_ku_0 = U_0(k)u_0 - ikF(k) + r_1$, $\lVert r_1 \rVert \le \tfrac{1}{2}k^2V_0^2\lVert u_0 \rVert$이다. $u(s) = U(s)u_0$은 $\lVert u(s) - U_0(s)u_0 \rVert \le sV_0\lVert u_0 \rVert$이므로 $U(k)u_0 = U_0(k)u_0 - i\int_0^kF + r_2$, $\lVert r_2 \rVert \le \tfrac{1}{2}k^2V_0^2\lVert u_0 \rVert$이다. $(**)$에 의해
$$
\begin{aligned}
&\Bigl\lVert kF(k) - \int_0^kF \Bigr\rVert \\
&\le \int_0^k\beta(k - s)\,ds\,\lVert u_0 \rVert_1 \\
&= \tfrac{1}{2}\beta k^2\lVert u_0 \rVert_1
\end{aligned}
$$
이므로 $\lVert L_ku_0 - U(k)u_0 \rVert \le \alpha_1k^2\lVert u_0 \rVert_1$이다. $0 \le j < n$에서 이것을 $U(jk)u_0$에 쓰면 오른쪽은 $\alpha_1k^2\exp(\mathsf{K}_1t)\lVert u_0 \rVert_1$ 이하이다. $L_k$의 거듭제곱의 노름이 $1$이므로 [[convergence-of-the-theta-scheme|안정하고 일관하면 수렴한다]]는 그 항목의 (4)에 의해 (2)이다.

**(3).** $u_0 \in \mathbf{H}^2_{\mathrm{per}}$라 하자. 적분방정식을 두 번 되풀이하면
$$
\begin{aligned}
&U(k)u_0 = U_0(k)u_0 - i\int_0^kF(s)\,ds \\
&\quad - \int_0^k\int_0^sG(r, s)\,dr\,ds + r_3, \\
&G(r, s) = U_0(k - s)B \\
&\qquad U_0(s - r)BU_0(r)u_0
\end{aligned}
$$
이고, $r_3$은 $B$가 세 번 든 삼중적분이므로 $\lVert r_3 \rVert \le \tfrac{1}{6}k^3V_0^3\lVert u_0 \rVert$이다. 한편 $\lambda$에서의 값이 $E(\lambda)U_0(k)E(\lambda)u_0$인 함수는 무한 번 미분가능하고 세 번째 도함수의 노름은 $(2V_0)^3\lVert u_0 \rVert$ 이하이다. $\lambda = \tfrac{k}{2}$에서 $0$ 둘레로 펼치면
$$
\begin{aligned}
S_ku_0 &= U_0(k)u_0 \\
&\quad - \tfrac{ik}{2}\bigl( F(0) + F(k) \bigr) \\
&\quad - \tfrac{k^2}{8}\bigl( G(0, 0) + 2G(0, k) \\
&\qquad\quad + G(k, k) \bigr) + r_4
\end{aligned}
$$
이고 $\lVert r_4 \rVert \le \tfrac{1}{6}(2V_0)^3(\tfrac{k}{2})^3\lVert u_0 \rVert = \tfrac{1}{6}k^3V_0^3\lVert u_0 \rVert$이다.

일차항을 견준다. $u_0 \in \mathbf{H}^4_{\mathrm{per}}$이면 $F$는 두 번 연속으로 미분되고 $F''(s) = -U_0(k - s)[A, [A, B]]U_0(s)u_0$이다. 부분적분을 두 번 하면
$$
\begin{aligned}
&\tfrac{k}{2}\bigl( F(0) + F(k) \bigr) - \int_0^kF \\
&= \tfrac{1}{2}\int_0^ks(k - s)F''(s)\,ds
\end{aligned}
$$
이므로 왼쪽의 노름은 $\tfrac{1}{12}\gamma k^3\lVert u_0 \rVert_2$ 이하이다. 양쪽이 $\mathbf{H}^2_{\mathrm{per}}$의 노름에 대하여 연속이므로 $P_Mu_0$으로 어림하여 $u_0 \in \mathbf{H}^2_{\mathrm{per}}$에서도 성립한다.

이차항을 견준다. $(**)$를 $f = BU_0(r)u_0$에 쓰면 $G$는 $s$에 대하여 립시츠 상수가 $\beta\mathsf{K}_1\lVert u_0 \rVert_1$이고, $a = s$, $f = u_0$에 쓰면 $r$에 대하여 $V_0\beta\lVert u_0 \rVert_1$이다. $\mathsf{K}_1 = V_0 + V_1$이므로 둘 다 $c = \beta(V_0 + V_1)\lVert u_0 \rVert_1$ 이하이다. 삼각형 $0 \le r \le s \le k$의 넓이는 $\tfrac{1}{2}k^2$이고 꼭짓점의 무게 $\tfrac{1}{4}, \tfrac{1}{2}, \tfrac{1}{4}$의 합은 $1$이다. 세 꼭짓점 $(0, 0)$, $(0, k)$, $(k, k)$까지의 거리 $|r - r'| + |s - s'|$을 삼각형에서 적분하면 차례로 $\tfrac{1}{2}k^3$, $\tfrac{1}{3}k^3$, $\tfrac{1}{2}k^3$이므로 이차항의 차의 노름은 $\bigl( \tfrac{1}{8} + \tfrac{1}{6} + \tfrac{1}{8} \bigr)ck^3 = \tfrac{5}{12}ck^3$ 이하이다.

모두 더하면 $\lVert S_ku_0 - U(k)u_0 \rVert \le \alpha_2k^3\lVert u_0 \rVert_2$이다. (2)에서처럼 더한다.

**(4).** $w \in \mathcal{T}_M$이면 점마다 절댓값이 $1$인 수를 곱한 것이므로 (가)의 (6)의 (ii)에 의해 $\lVert I_M(E(\tfrac{k}{2})w) \rVert = \lVert w \rVert$이다. $U_0(k)$는 $\mathcal{T}_M$을 보존하므로 $S_{k,M}$은 $\mathcal{T}_M$의 노름을 보존하는 선형사상이고, 유한차원이므로 전사이다.

아래에서 $C$는 $V$, $T$, $m$에만 의존하는 수이고 나올 때마다 달라도 된다. $0 < k \le T$라 하고 $E = E(\tfrac{k}{2})$, $\delta = (M + 1)^{-m}$으로 쓴다. 함수 $\exp(-\tfrac{i}{2}kV) - 1$과 그 $m$계까지의 도함수는 절댓값이 $Ck$ 이하이므로 (가)의 (3)의 (ii)에 의해 $\lVert (E - 1)w \rVert_m \le Ck\lVert w \rVert_m$이고 $\lVert Ew \rVert_m \le C\lVert w \rVert_m$이다. $w \in \mathcal{T}_M$이면 $I_Mw = w$이므로 (가)의 (6)의 (iv)에 의해
$$
\begin{aligned}
&\lVert I_M(Ew) - Ew \rVert \\
&= \lVert (I_M - 1)((E - 1)w) \rVert \\
&\le Ck\delta\lVert w \rVert_m
\end{aligned}
$$
이다. $v \in \mathcal{T}_M$, $z = I_M(Ev)$라 하면 $\lVert z \rVert_m \le C\lVert v \rVert_m$이고
$$
\begin{aligned}
&S_{k,M}v - S_kv \\
&= \bigl( I_M(EU_0(k)z) - EU_0(k)z \bigr) \\
&\quad + EU_0(k)(z - Ev)
\end{aligned}
$$
이므로 $\lVert S_{k,M}v - S_kv \rVert \le Ck\delta\lVert v \rVert_m$이다.

$u_j = U(jk)u_0$, $v_j = P_Mu_j$라 하자. $0 \le s \le k$에서 $y(s) = U(s)P_Mu_j - P_MU(s)u_j$는 $P_M$과 $U_0$이 교환하므로
$$
\begin{aligned}
&y(s) = -i\int_0^sU_0(s - r)\bigl( By(r) \\
&\quad + (BP_M - P_MB)U(r)u_j \bigr)\,dr
\end{aligned}
$$
를 만족한다. $BP_M - P_MB = -B(1 - P_M) + (1 - P_M)B$이므로 (가)의 (5)에 의해 둘째 항의 노름은 $C\delta\lVert U(r)u_j \rVert_m$ 이하이고, 그론월 부등식에서 $\lVert y(k) \rVert \le Ck\delta\lVert u_0 \rVert_m$이다. 여기서 (1)의 (ii)로 $\lVert U(r)u_j \rVert_m \le C\lVert u_0 \rVert_m$을 썼다. 모으면
$$
\begin{aligned}
&\lVert S_{k,M}v_j - v_{j+1} \rVert \\
&\le \lVert S_{k,M}v_j - S_kv_j \rVert \\
&\quad + \lVert S_kv_j - U(k)v_j \rVert + \lVert y(k) \rVert \\
&\le Ck(k^2 + \delta)\lVert u_0 \rVert_m
\end{aligned}
$$
이다. 가운데 항에는 (3)의 한 걸음의 어림을 썼다. 안정하고 일관하면 수렴한다는 진술을 $S_{k,M}$에 다시 쓰면 $\lVert S_{k,M}^nI_Mu_0 - v_n \rVert \le \lVert I_Mu_0 - P_Mu_0 \rVert + CT(k^2 + \delta)\lVert u_0 \rVert_m$이다. $\lVert I_Mu_0 - P_Mu_0 \rVert$와 $\lVert v_n - u_n \rVert$은 $C\delta\lVert u_0 \rVert_m$ 이하이다.
:::

## 예시와 반례

:::example[코사인 퍼텐셜에서 두 분해의 오차]
$V(x) = \cos x$, $u_0(x) = \dfrac{1}{2 - \cos x}$이고 $t = 1$까지 갑니다. $V_0 = \dots = V_4 = 1$이므로 $\alpha_1 = 1.75$, $\alpha_2 \approx 1.771$입니다. 점은 $65$개이고, 참해는 행렬의 지수함수로 구했습니다.

| $k$ | 리 분해의 오차 | 스트랭 분해의 오차 |
|---|---|---|
| $1/8$ | $5.41 \times 10^{-2}$ | $1.36 \times 10^{-3}$ |
| $1/16$ | $2.71 \times 10^{-2}$ | $3.40 \times 10^{-4}$ |
| $1/32$ | $1.36 \times 10^{-2}$ | $8.49 \times 10^{-5}$ |
| $1/64$ | $6.79 \times 10^{-3}$ | $2.12 \times 10^{-5}$ |

걸음을 반으로 줄일 때마다 왼쪽은 $2$분의 $1$, 오른쪽은 $4$분의 $1$이 됩니다. (3)의 상한은 $k = 1/64$에서 $4.7 \times 10^{-2}$이므로 실제 오차보다 이천 배쯤 큽니다. 상한은 차수와 무엇에 의존하는지를 알려 주지, 오차의 크기를 알려 주지는 않습니다.
:::

:::example[점을 몇 개 써야 하는가]
같은 문제에서 $k = 1/1024$로 두고 $M$만 바꿉니다.

| $M$ | 점의 수 | 오차 |
|---|---|---|
| $4$ | $9$ | $1.27 \times 10^{-2}$ |
| $6$ | $13$ | $6.87 \times 10^{-4}$ |
| $8$ | $17$ | $4.56 \times 10^{-5}$ |
| $12$ | $25$ | $2.34 \times 10^{-7}$ |

계수가 등비수열처럼 줄어드는 함수여서 오차도 그렇게 줄어듭니다. 자리의 오차는 점 $25$개로 거의 없어지고, 그 뒤로는 시각의 걸음만 문제입니다.
:::

:::example[조화진동자에서 본 차수]
$V(x) = \tfrac{1}{2}x^2$은 주기함수가 아니므로 정리를 바로 쓸 수 없습니다. 그래도 $[-12, 12)$를 원으로 보고 점 $256$개로 계산합니다. 처음 상태가 $\pi^{-1/4}\exp(-\tfrac{1}{2}(x - 1)^2)$이면 참해는 모양이 그대로인 채 중심이 $\cos t$로 흔들립니다. $t = 1$에서 스트랭 분해의 오차는 $k = 1/8, 1/16, 1/32, 1/64$에서 차례로 $1.55 \times 10^{-3}$, $3.86 \times 10^{-4}$, $9.64 \times 10^{-5}$, $2.41 \times 10^{-5}$입니다. 비는 $4.01$, $4.00$, $4.00$입니다. 상태가 상자의 끝에서 거의 $0$이라 끝의 영향이 보이지 않습니다. 이것은 계산에서 본 차수이고 위의 정리가 보장한 것은 아닙니다.
:::

:::counterexample[끊어진 퍼텐셜]
$|x - \pi| < 1$에서 $V(x) = 5$, $[0, 2\pi]$의 나머지에서 $V(x) = 0$이라 합시다. 같은 $u_0$에서 시작해 점 $513$개의 격자에서 시각의 오차만 재면 다음과 같습니다. 오른쪽은 $V(x) = 5\cos x$일 때입니다.

| $k$ | 끊어진 $V$ | $5\cos x$ |
|---|---|---|
| $1/16$ | $1.04 \times 10^{-1}$ | $5.45 \times 10^{-3}$ |
| $1/64$ | $2.34 \times 10^{-2}$ | $3.40 \times 10^{-4}$ |
| $1/256$ | $3.35 \times 10^{-3}$ | $2.12 \times 10^{-5}$ |
| $1/512$ | $2.57 \times 10^{-3}$ | $5.31 \times 10^{-6}$ |

걸음을 $32$분의 $1$로 줄이면 오른쪽 오차는 약 $1000$분의 $1$이 되지만 왼쪽은 약 $40$분의 $1$이 될 뿐이고, 줄어드는 모양도 고르지 않습니다. 교환자에 $V'$이 들어 있는데 그것이 없기 때문에 증명의 첫 단계부터 쓸 수 없습니다.
:::

## 확인 질문

:::check[$V$에 상수 $c$를 더하면 스트랭 분해의 오차는 어떻게 되는가?]
변하지 않습니다. $S_k$와 $U(k)$에 모두 $\exp(-ick)$이 곱해질 뿐이므로 차의 노름이 같습니다. (3)의 상수에는 $V_0$이 들어 있지만, $c$를 골라 $|V|$의 최댓값을 가장 작게 한 뒤에 써도 됩니다.
:::

:::check[스트랭 분해를 $n$걸음 하는 것과 리 분해를 $n$걸음 하는 것은 어떤 사이인가?]
$S_k = E(\tfrac{k}{2})\,U_0(k)E(\tfrac{k}{2})$이고 $L_k = E(k)U_0(k)$이므로 $S_k = E(-\tfrac{k}{2})\,L_k\,E(\tfrac{k}{2})$입니다. 따라서 $S_k^n = E(-\tfrac{k}{2})\,L_k^n\,E(\tfrac{k}{2})$입니다. 리 분해의 앞뒤에 반걸음씩만 더하면 차수가 하나 올라갑니다. 프로그램에서 단계 3과 단계 1을 묶는 것이 이 식입니다.
:::
