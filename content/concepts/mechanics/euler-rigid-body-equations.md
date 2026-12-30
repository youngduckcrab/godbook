---
title: 강체의 오일러 방정식
title_en: Euler's Equations for a Rigid Body
aliases: [오일러 방정식 (강체), 강체의 자유 회전, 폴호드, 푸앵소의 운동, 몸에서 본 각운동량, Euler equations, free rigid body, polhode]
kind: theorem
field: mechanics
msc: ["70E15", "34C25"]
level: undergrad
summary: 물체에 올라타 읽은 각속도가 만족하는 연립 미분방정식을 구한다. 돌림힘이 없으면 운동에너지와 각운동량의 크기가 보존되고 해는 모든 시각에 있으며 각속도에서 회전이 정해진다. 이어서 평형점을 모두 찾고, 평형점이 아닌 해가 언제 주기해인지를 빠짐없이 가린다.
requires: [standard-inner-product, norm-in-inner-product-space, cross-product, rotation-about-an-axis, matrix-exponential, angular-velocity, inertia-matrix, positive-definite-matrix, rigid-body-motion-equations, equilibrium-and-stability, continuously-differentiable-map, orbit-of-an-autonomous-system, interval, positively-oriented-orthonormal-basis, derivative-along-solutions, compact-space, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, motion-in-a-rotating-frame, maximal-solution-leaves-compact-sets, heine-borel-in-rn, limit-set-in-a-compact-set, omega-limit-set, inverse-function-theorem, derivative-and-monotonicity, intermediate-value-theorem]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "7.2.3 소절 Euler Equations, 식 (7.28)–(7.33), pp.132–133; 연습문제 7.6, p.139"
    checked: original
    note: "출처는 행렬 꼴의 운동방정식 (7.24)를 주축 좌표에서 성분으로 풀어 (7.31)을 얻고, 거기에서 각운동량의 시간 변화 (7.33)을 계산한다. (1)의 증명은 방향이 거꾸로인 연습문제 7.6의 길을 따라 각운동량의 방정식에서 시작한다. (2)와 (3)의 해가 모든 시각에 있다는 것과 (5), (6)의 주기해의 판정은 이 사이트의 동역학계 정리로 증명한 것이다. (6)의 가운데 주축을 지나는 준위집합은 출처 7.3.3 소절(pp.136–138)이 선형화로 다루는 불안정한 회전이 놓인 곳이다."
  - ref: dunajski-integrable-systems
    loc: "1.3절 Poisson structures, 식 (1.3.9)와 그 뒤의 예, p.17"
    checked: original
    note: "출처는 ℝ³ 의 좌표 함수 사이에 괄호를 정하고, 주축 좌표의 제곱을 상수로 나누어 더한 것의 절반을 해밀토니안으로 삼아 질량중심이 고정된 강체의 방정식을 얻는다. 출처의 변수를 몸에서 본 각운동량의 주축 좌표로, 상수를 주관성모멘트로 읽으면 해밀토니안은 (2)의 첫째 제일적분이고, 출처가 모든 좌표와 괄호가 0 이라고 적는 함수는 (2)의 둘째 제일적분의 함수이다. 이렇게 읽은 출처의 방정식은 (1)의 돌림힘이 0 인 방정식과 오른쪽의 부호가 반대이고, 시간을 거꾸로 하면 같아진다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 두 주관성모멘트가 같은 경우와 질점이 하나인 경우에 거짓이던 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $\times$는 [[cross-product|외적]], $K_a$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 $K_ax = a \times x$인 행렬, $\exp$는 [[matrix-exponential|행렬 지수]]이다. 미분가능한 회전과 그 각속도 $w$, 몸에서 본 각속도 $\Omega$는 [[angular-velocity|각속도]]의 것이고, 두 번 미분가능한 회전은 그 도함수도 미분가능한 것이다. $\mathsf{I}$는 [[inertia-matrix|관성행렬]]이고 [[positive-definite-matrix|양의 정부호]]라 가정한다. $I_1$, $I_2$, $I_3$은 그 주관성모멘트이고, 모두 양수이다.

$R$가 두 번 미분가능한 회전일 때 $\Lambda = R\,\mathsf{I}\,\Omega$를 $R$의 **각운동량**, $\mathsf{I}\,\Omega = R^T\Lambda$를 **몸에서 본 각운동량**이라 한다. [[rigid-body-motion-equations|움직이는 강체의 방정식]]의 (2)와 (5)에 의해 이것은 질량중심에 대한, 또는 고정점에 대한 각운동량이다.

**오일러 방정식.** $x \in \mathbb{R}^3$에서 $e(x) = \mathsf{I}^{-1}(\mathsf{I}x \times x)$로 정한 $e : \mathbb{R}^3 \to \mathbb{R}^3$에 대하여, [[equilibrium-and-stability|자율 연립 방정식]] $x' = e(x)$, 곧
$$
\mathsf{I}x' = \mathsf{I}x \times x
$$
를 $\mathsf{I}$의 **오일러 방정식**(Euler's equations)이라 한다. $e$는 [[continuously-differentiable-map|연속미분가능]]하다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^3$과 평형점은 평형점과 점근 안정의 것이고, 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이다. 또
$$
\begin{aligned}
\mathcal{T}(x) &= \tfrac{1}{2}\langle \mathsf{I}x, x \rangle, \\
\mathcal{S}(x) &= \lVert \mathsf{I}x \rVert^2
\end{aligned}
$$
라 한다. 다음이 성립한다.

1. (각운동량의 방정식) $I$가 [[interval|구간]], $R : I \to M_{3 \times 3}$이 두 번 미분가능한 회전, $N : I \to \mathbb{R}^3$이 곡선이라 하자.
   - (i) $\Lambda' = N$인 것은 정확히
     $$
     \mathsf{I}\,\Omega' = \mathsf{I}\,\Omega \times \Omega + R^TN
     $$
     일 때이다.
   - (ii) (주축 좌표) $a_1, a_2, a_3$이 $\mathsf{I}a_j = I_ja_j$인 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]이면(이런 기저가 있다), $\Omega_j = \langle \Omega, a_j \rangle$, $N_j = \langle R^TN, a_j \rangle$로 쓸 때 (i)의 식은
     $$
     \begin{aligned}
     I_1\Omega_1' &= (I_2 - I_3)\Omega_2\Omega_3 \\
     &\quad + N_1, \\
     I_2\Omega_2' &= (I_3 - I_1)\Omega_3\Omega_1 \\
     &\quad + N_2, \\
     I_3\Omega_3' &= (I_1 - I_2)\Omega_1\Omega_2 \\
     &\quad + N_3
     \end{aligned}
     $$
     이다.
2. (보존량과 모든 시각) $\mathcal{T}$와 $\mathcal{S}$는 $\mathbb{R}^3$에서 오일러 방정식의 [[derivative-along-solutions|제일적분]]이다. 모든 $x \in \mathbb{R}^3$에서 $I_x = \mathbb{R}$이다.
3. (돌림힘이 없는 회전) $s$가 실수이고 $R_0 \in \operatorname{SO}(3)$, $x \in \mathbb{R}^3$이라 하자. $R(s) = R_0$이고 $\Omega(s) = x$이며 $\Lambda$가 상수인 두 번 미분가능한 회전 $R : \mathbb{R} \to M_{3 \times 3}$이 정확히 하나 있고, 모든 $t$에서 $\Omega(t) = \varphi_x(t - s)$이다. $I$가 $s \in I$인 구간일 때 $I$ 위의 그런 회전은 $R$를 $I$로 제한한 것이다. $\Lambda$가 상수인 회전을 **자유 회전**이라 한다. 자유 회전에서 $\tfrac{1}{2}\langle \mathsf{I}\,\Omega, \Omega \rangle$과 $\lVert \mathsf{I}\,\Omega \rVert$는 상수이다.
4. (평형점) $x$가 오일러 방정식의 평형점인 것은 정확히 $x = 0$이거나 $x$가 $\mathsf{I}$의 고유벡터일 때이다. (3)에서 $x$가 평형점이면 $R(t) = R_0\exp((t - s)K_x)$이고 각속도 $w$는 상수 벡터 $R_0x$이다.
5. (평형점이 없는 준위집합) $c_1$, $c_2$가 실수이고 $P = \{z \in \mathbb{R}^3 : \mathcal{T}(z) = c_1,\ \mathcal{S}(z) = c_2\}$라 하자. $P$는 [[compact-space|콤팩트]]이고, $P$에 평형점이 없으면 모든 $x \in P$에서 $\varphi_x$는 주기해이다.
6. (주기해의 판정) $I_1 \le I_2 \le I_3$이라 하고, $x \in \mathbb{R}^3$이 평형점이 아니라 하자. $\varphi_x$가 주기해가 아닌 것은 정확히 $I_1 < I_2 < I_3$이고 $\mathcal{S}(x) = 2I_2\mathcal{T}(x)$일 때이다.
:::

:::english
Let $\mathsf{I}$ be an inertia matrix, assumed positive definite, with principal moments $I_1, I_2, I_3 > 0$. For a twice differentiable rotation $R$ with angular velocity $w$, and $\Omega$ seen from the body, call $\Lambda = R\,\mathsf{I}\,\Omega$ the **angular momentum** of $R$ and $\mathsf{I}\,\Omega = R^T\Lambda$ the **angular momentum seen from the body**; this is the angular momentum about the center of mass, or about the fixed point. Put $e(x) = \mathsf{I}^{-1}(\mathsf{I}x \times x)$ for $x \in \mathbb{R}^3$. The autonomous system $x' = e(x)$, that is $\mathsf{I}x' = \mathsf{I}x \times x$, is called **Euler's equations** for $\mathsf{I}$; the map $e$ is continuously differentiable. Let $\varphi_x : I_x \to \mathbb{R}^3$ be the maximal solution starting at $x$, and put $\mathcal{T}(x) = \frac{1}{2}\langle \mathsf{I}x, x\rangle$, $\mathcal{S}(x) = \lVert \mathsf{I}x\rVert^2$. (1) Let $R : I \to M_{3 \times 3}$ be a twice differentiable rotation on an interval and $N : I \to \mathbb{R}^3$ a curve. (i) $\Lambda' = N$ if and only if $\mathsf{I}\,\Omega' = \mathsf{I}\,\Omega \times \Omega + R^TN$. (ii) If $a_1, a_2, a_3$ is a positively oriented orthonormal basis with $\mathsf{I}a_j = I_ja_j$ (such a basis exists), then with $\Omega_j = \langle \Omega, a_j\rangle$ and $N_j = \langle R^TN, a_j\rangle$ the equation in (i) reads $I_1\Omega_1' = (I_2 - I_3)\Omega_2\Omega_3 + N_1$, $I_2\Omega_2' = (I_3 - I_1)\Omega_3\Omega_1 + N_2$, $I_3\Omega_3' = (I_1 - I_2)\Omega_1\Omega_2 + N_3$. (2) $\mathcal{T}$ and $\mathcal{S}$ are first integrals of Euler's equations on $\mathbb{R}^3$, and $I_x = \mathbb{R}$ for all $x$. (3) Let $s \in \mathbb{R}$, $R_0 \in \operatorname{SO}(3)$ and $x \in \mathbb{R}^3$. There is exactly one twice differentiable rotation $R$ on $\mathbb{R}$ with $R(s) = R_0$, $\Omega(s) = x$ and $\Lambda$ constant, and $\Omega(t) = \varphi_x(t - s)$ for all $t$. On an interval $I$ containing $s$, such a rotation is the restriction of $R$ to $I$. A rotation with $\Lambda$ constant is called a **free rotation**; along it $\frac{1}{2}\langle \mathsf{I}\,\Omega, \Omega\rangle$ and $\lVert \mathsf{I}\,\Omega\rVert$ are constant. (4) $x$ is an equilibrium point of Euler's equations if and only if $x = 0$ or $x$ is an eigenvector of $\mathsf{I}$. If $x$ in (3) is an equilibrium point, then $R(t) = R_0\exp((t - s)K_x)$ and the angular velocity $w$ is the constant vector $R_0x$. (5) For real $c_1, c_2$ let $P = \{z \in \mathbb{R}^3 : \mathcal{T}(z) = c_1, \mathcal{S}(z) = c_2\}$. Then $P$ is compact, and if $P$ contains no equilibrium point, then $\varphi_x$ is a periodic solution for every $x \in P$. (6) Let $I_1 \le I_2 \le I_3$ and suppose that $x$ is not an equilibrium point. Then $\varphi_x$ fails to be a periodic solution if and only if $I_1 < I_2 < I_3$ and $\mathcal{S}(x) = 2I_2\mathcal{T}(x)$.
:::

## 직관

돌림힘이 없으면 바닥에서 본 각운동량 $\Lambda$는 움직이지 않는 화살표입니다. 물체에 올라탄 사람은 자기가 도는 것을 모르므로, 그 사람의 눈에는 화살표가 거꾸로 돕니다. 몸에서 본 각운동량 $\mathsf{I}\,\Omega$의 변화가 $\mathsf{I}\,\Omega \times \Omega$인 것은 이 때문입니다.

올라탄 사람이 보는 화살표는 방향이 바뀌어도 길이는 그대로입니다. 그래서 $\mathsf{I}\,\Omega$는 한 구면 위를 움직입니다. 운동에너지도 보존되므로 $\mathsf{I}\,\Omega$는 한 타원면 위에도 있습니다. 화살표 끝은 구면과 타원면이 만나는 곳을 따라 움직입니다. 그 위에 멈추는 점이 하나도 없으면, 화살표는 한 바퀴를 돌아 처음 자리로 오고 같은 일을 되풀이합니다. (5)가 이 말을 증명합니다.

멈추는 점은 $\Omega$가 $0$이거나 주축 방향일 때뿐입니다. 주관성모멘트가 가장 작거나 가장 큰 주축 위의 점을 지나는 준위집합에는 멈추는 점만 있습니다. 세 주관성모멘트가 서로 다르면 가운데 주축은 다릅니다. 그 위의 $0$이 아닌 점을 지나는 준위집합에는 멈추지 않는 점도 있고, 거기에서 출발한 해는 되풀이하지 않습니다. (6)은 되풀이하지 않는 해가 이것뿐이라고 말합니다.

## 증명

:::idea
(1)은 $\Lambda = R\,\mathsf{I}\,\Omega$를 미분하는 것이다. (2)는 타원면 $\mathcal{T} = c$가 콤팩트하다는 데서 나온다. (5)에서는 해가 다가가는 점 $y$ 가까이에서 준위집합 $P$가 $y$를 지나는 해의 짧은 도막과 같음을 역함수 정리로 보인다. 해가 $y$ 가까이로 다시 오면 $y$ 자신을 지나야 하므로 두 번째 지날 때 주기가 생긴다.
:::

:::hint
$x$가 평형점이 아니면 $\mathsf{I}x$, $\mathsf{I}\mathsf{I}x$, $e(x)$는 일차독립이다.
:::

:::hint
$\mathcal{S}(x) - 2I_j\mathcal{T}(x)$를 주축 좌표로 써 보라. $I_j$가 셋 가운데 가장 작거나 가장 크면 모든 항의 부호가 같다.
:::

:::proof
"외적 (n)", "각속도 (n)", "궤도 (n)"은 [[cross-product|외적]], [[angular-velocity|각속도]], [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 번호이다. $e$의 성분은 $x$의 성분의 이차 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $e$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능하면 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다.

**(1)** (i) $R$가 두 번 미분가능하므로 각속도 (1)과 [[motion-in-a-rotating-frame|회전 좌표계의 운동]]의 (1)에 의해 $\Omega$는 미분가능하다. 각속도 (2)의 (ii)를 $X = \mathsf{I}\,\Omega$로 쓰면
$$
\Lambda' = R\bigl(\mathsf{I}\,\Omega' + \Omega \times \mathsf{I}\,\Omega\bigr)
$$
이다. $R^T$를 곱하면 $\Lambda' = N$은 $\mathsf{I}\,\Omega' + \Omega \times \mathsf{I}\,\Omega = R^TN$과 같고, $\Omega \times \mathsf{I}\,\Omega = -\mathsf{I}\,\Omega \times \Omega$이다.

(ii) [[inertia-matrix|관성행렬]]의 (3)의 기저 $a_1, a_2, a_3$이 양의 방향이 아니면 $a_3$을 $-a_3$으로 바꾼다. 양의 방향이면 $a_1 \times a_2 = a_3$, $a_2 \times a_3 = a_1$, $a_3 \times a_1 = a_2$이다([[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (4)). $\Omega = \sum_j \Omega_ja_j$, $\mathsf{I}\,\Omega = \sum_j I_j\Omega_ja_j$를 넣고 전개하면 $\mathsf{I}\,\Omega \times \Omega$의 $a_1$ 성분은 $I_2\Omega_2\Omega_3 - I_3\Omega_3\Omega_2$이고, $a_2$ 성분은 $I_3\Omega_3\Omega_1 - I_1\Omega_1\Omega_3$, $a_3$ 성분은 $I_1\Omega_1\Omega_2 - I_2\Omega_2\Omega_1$이다.

**(2)** $\mathsf{I}$가 대칭행렬이므로 $\operatorname{grad}\mathcal{T}(x) = \mathsf{I}x$이고 $\operatorname{grad}\mathcal{S}(x) = 2\,\mathsf{I}\mathsf{I}x$이다. 외적 (3)에 의해
$$
\begin{aligned}
\langle \mathsf{I}x, e(x) \rangle &= \langle x, \mathsf{I}x \times x \rangle = 0, \\
\langle 2\,\mathsf{I}\mathsf{I}x, e(x) \rangle &= 2\langle \mathsf{I}x, \mathsf{I}x \times x \rangle = 0
\end{aligned}
$$
이므로 둘 다 제일적분이다. $\mu > 0$을 $\mathsf{I}$의 가장 작은 고윳값이라 하면 $\mu\lVert z \rVert^2 \le 2\mathcal{T}(z)$이다([[positive-definite-matrix|양의 정부호 행렬]]의 (4)). 따라서 $\varphi_x$의 값은 모두 유계인 집합 $\{z : \mu\lVert z \rVert^2 \le 2\mathcal{T}(x)\}$에 있다. $\lVert \varphi_x \rVert$가 유계이므로 [[maximal-solution-leaves-compact-sets|콤팩트 집합을 벗어나는 최대 해]]의 (4)의 (ii)에 의해 $I_x = \mathbb{R}$이다.

**(3)** $\Omega(t) = \varphi_x(t - s)$로 정한 $\Omega : \mathbb{R} \to \mathbb{R}^3$은 미분가능하므로 연속이고, 각속도 (4)에 의해 $R(s) = R_0$이고 몸에서 본 각속도가 $\Omega$인 미분가능한 회전 $R$가 정확히 하나 있다. $R' = RK_\Omega$의 오른쪽이 미분가능하므로 $R$는 두 번 미분가능하다. $\mathsf{I}\,\Omega' = \mathsf{I}\,\Omega \times \Omega$이므로 (1)의 (i)을 $N = 0$으로 쓰면 $\Lambda$는 상수이다.

거꾸로 $\tilde{R}$가 $s \in I$인 구간 $I$ 위의 두 번 미분가능한 회전이고 $\tilde{R}(s) = R_0$, 몸에서 본 각속도 $\tilde{\Omega}$가 $\tilde{\Omega}(s) = x$를 만족하며 각운동량이 상수라 하자. (1)의 (i)에 의해 $\tilde{\Omega}$는 오일러 방정식의 해이므로 평형점과 점근 안정의 (2)에 의해 $\tilde{\Omega}(t) = \varphi_x(t - s)$이고, 각속도 (4)의 유일성에 의해 $\tilde{R}$는 $R$의 제한이다. 마지막 문장은 (2)이다.

**(4)** $\mathsf{I}^{-1}$이 단사이므로 $e(x) = 0$은 $\mathsf{I}x \times x = 0$과 같고, 외적 (5)에 의해 이것은 $\mathsf{I}x$와 $x$가 일차종속이라는 말이다. $x \ne 0$이면 이것은 $\mathsf{I}x = \lambda x$인 실수 $\lambda$가 있다는 말이다. $x$가 평형점이면 $\Omega$는 상수 $x$이므로 각속도 (5)의 (ii)에 의해 $R(t) = R_0\exp((t - s)K_x)$이고, $\exp((t - s)K_x)x = x$이므로 $w = Rx = R_0x$이다. 이 마지막 등식은 $x = 0$이면 분명하고, $x \ne 0$이면 $\exp((t - s)K_x)$가 $x/\lVert x \rVert$를 축으로 하는 회전이라는 데서 나온다.

**(5)** $P$는 연속함수의 준위집합 둘의 교집합이므로 닫힌집합이고 (2)의 부등식에 의해 유계이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에 의해 콤팩트이다. $\mathcal{T}$와 $\mathcal{S}$가 제일적분이므로 $z \in P$이면 $\varphi_z$의 값은 모두 $P$에 있다. $P$에 평형점이 없다고 하고 $x \in P$라 하자. [[limit-set-in-a-compact-set|콤팩트 집합 안의 ω-극한집합]]의 (2)에 의해 $x$의 [[omega-limit-set|ω-극한집합]]에 드는 $y \in P$가 있다.

먼저 다음을 보인다. **양수 $\eta$와 $y \in B$인 열린집합 $B$가 있어, $P \cap B$의 모든 점 $z$는 $|\sigma| < \eta$인 어떤 $\sigma$에 대하여 $z = \varphi_y(\sigma)$이다.** $v = e(y)$라 하고 $G : \mathbb{R}^3 \to \mathbb{R}^3$을
$$
G(z) = \bigl(\mathcal{T}(z), \mathcal{S}(z), \langle z, v \rangle\bigr)
$$
로 정한다. $G$의 $y$에서의 야코비 행렬의 행은 차례로 $\mathsf{I}y$, $2\,\mathsf{I}\mathsf{I}y$, $v$이다. $\alpha\,\mathsf{I}y + \beta\,\mathsf{I}\mathsf{I}y = 0$이면 $\mathsf{I}^{-1}$을 곱하여 $\alpha y + \beta\,\mathsf{I}y = 0$이고, $y$가 평형점이 아니므로 $y$와 $\mathsf{I}y$는 일차독립이어서 $\alpha = \beta = 0$이다. $v \ne 0$이고 (2)의 증명에 의해 $v$는 $\mathsf{I}y$, $\mathsf{I}\mathsf{I}y$와 직교한다. 그러므로 세 행은 일차독립이고 $DG(y)$는 가역이다. [[inverse-function-theorem|역함수 정리]]에 의해 $y$를 품는 열린집합 $V$가 있어 $G$는 $V$에서 단사이다. $q(\sigma) = \langle \varphi_y(\sigma), v \rangle$는 연속미분가능하고 $q'(0) = \lVert v \rVert^2 > 0$이므로, 양수 $\eta$가 있어 $|\sigma| \le \eta$이면 $\varphi_y(\sigma) \in V$이고 $q'(\sigma) > 0$이다. $q$는 $[-\eta, \eta]$에서 순증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)). 이제
$$
\begin{aligned}
B = \{z \in V :\ &q(-\eta) < \langle z, v \rangle \\
&< q(\eta)\}
\end{aligned}
$$
라 하면 $B$는 $y$를 품는 열린집합이다. $z \in P \cap B$이면 [[intermediate-value-theorem|사잇값 정리]]에 의해 $|\sigma| < \eta$이고 $q(\sigma) = \langle z, v \rangle$인 $\sigma$가 있다. $\varphi_y(\sigma) \in P$이므로 $G(\varphi_y(\sigma)) = G(z)$이고, 두 점이 모두 $V$에 있으므로 $z = \varphi_y(\sigma)$이다.

$y$가 $x$의 ω-극한집합의 원소이므로 $0 \le t_1$이고 $\varphi_x(t_1) \in B$인 $t_1$이 있고, $t_1 + 2\eta \le t_2$이고 $\varphi_x(t_2) \in B$인 $t_2$도 있다. 위에서 보인 것에 의해 $j = 1, 2$에서 $\varphi_x(t_j) = \varphi_y(\sigma_j)$, $|\sigma_j| < \eta$인 $\sigma_j$가 있다. $t$에서의 값이 $\varphi_x(t_j + t)$와 $\varphi_y(\sigma_j + t)$인 두 곡선은 $0$에서 같은 값을 갖는 오일러 방정식의 최대 해이므로 같고, $t = -\sigma_j$를 넣으면 $\varphi_x(t_j - \sigma_j) = y$이다. $t_2 - t_1 \ge 2\eta > \sigma_2 - \sigma_1$이므로 $t_1 - \sigma_1 < t_2 - \sigma_2$이고, 궤도 (2)의 (ii)에 의해 두 수의 차는 $\varphi_x$의 주기이다. $x$는 평형점이 아니므로 $\varphi_x$는 주기해이다.

**(6)** 주축 좌표 $x_j = \langle x, a_j \rangle$로 쓰면 $j \in \{1, 2, 3\}$마다
$$
\begin{aligned}
&\mathcal{S}(x) - 2I_j\mathcal{T}(x) \\
&\quad = \sum_{k=1}^{3} I_k(I_k - I_j)x_k^2
\end{aligned}
$$
이다. 이 식을 (가)라 하자.

$x$를 지나는 준위집합 $P$에 평형점 $z$가 있다고 하자. $z = 0$이면 $\mathcal{T}(x) = 0$이고 $x = 0$이 되어 $x$가 평형점이 아니라는 것에 어긋난다. 따라서 (4)에 의해 $z$는 어떤 $j$에 대하여 $\mathsf{I}z = I_jz$이고, $\mathcal{S}(z) = I_j^2\lVert z \rVert^2 = 2I_j\mathcal{T}(z)$이므로 $\mathcal{S}(x) = 2I_j\mathcal{T}(x)$이다. $I_j = I_1$이거나 $I_j = I_3$이면 (가)의 모든 항의 부호가 같으므로 모든 항이 $0$이고, $I_k \ne I_j$인 $k$에서 $x_k = 0$이다. 그러면 $\mathsf{I}x = I_jx$가 되어 $x$가 평형점이므로 모순이다. 그러므로 $I_1 < I_j < I_3$이고, 이것은 $j = 2$이고 $I_1 < I_2 < I_3$이며 $\mathcal{S}(x) = 2I_2\mathcal{T}(x)$라는 뜻이다. 이 조건이 성립하지 않으면 $P$에 평형점이 없고 (5)에 의해 $\varphi_x$는 주기해이다.

거꾸로 $I_1 < I_2 < I_3$이고 $\mathcal{S}(x) = 2I_2\mathcal{T}(x)$라 하자. $\varphi_x$의 주축 좌표를 $\xi_1$, $\xi_2$, $\xi_3$이라 하면 $\mathcal{S} - 2I_2\mathcal{T}$가 제일적분이므로 (가)에 의해 모든 $t$에서
$$
\begin{aligned}
&I_3(I_3 - I_2)\xi_3^2 \\
&\quad = I_1(I_2 - I_1)\xi_1^2
\end{aligned}
$$
이다. 어떤 $t$에서 $\xi_1\xi_3 = 0$이면 이 식에 의해 $\xi_1 = \xi_3 = 0$이고 $\varphi_x(t)$는 $0$이거나 고유벡터이므로 평형점이다. 이것은 궤도 (4)의 (ii)에 어긋난다. 그러므로 $\xi_1\xi_3$은 $0$이 되지 않고, 사잇값 정리에 의해 부호가 일정하다. $I_2\xi_2' = (I_3 - I_1)\xi_3\xi_1$이므로 $\xi_2$는 순증가이거나 순감소이고, $\varphi_x$는 같은 값을 두 번 갖지 않는다. 따라서 주기해가 아니다.
:::

## 예시와 반례

:::example[주기의 어림]
$\mathsf{I} = \operatorname{diag}(1, 2, 3)$이고 $x = (1, 0, 1)$이라 합시다. $\mathcal{T}(x) = 2$, $\mathcal{S}(x) = 10$이고 $2I_2\mathcal{T}(x) = 8 \ne 10$이므로 (6)에 의해 $\varphi_x$는 주기해입니다. 준위집합의 두 식
$$
\begin{aligned}
z_1^2 + 2z_2^2 + 3z_3^2 &= 4, \\
z_1^2 + 4z_2^2 + 9z_3^2 &= 10
\end{aligned}
$$
을 풀면 $z_1^2 + z_2^2 = 1$이고 $z_3^2 = 1 - \tfrac{1}{3}z_2^2$입니다. $\tfrac{2}{3} \le z_3^2$이므로 해를 따라 $z_3$은 $0$이 되지 않고 계속 양수입니다. 오일러 방정식은 $z_1' = -z_3z_2$, $z_2' = z_3z_1$이므로, $(z_1, z_2)$는 단위원을 각속도 $z_3$으로 돕니다. $z_3$이 $\sqrt{2/3}$과 $1$ 사이에 있으므로 한 바퀴에 걸리는 시간은 $2\pi$와 $\sqrt{3/2} \cdot 2\pi$ 사이입니다.
:::

:::counterexample[되풀이하지 않는 해]
$\mathsf{I} = \operatorname{diag}(1, 2, 3)$이고 $c > 0$, $k = c/\sqrt{3}$이라 합시다. $C(t) = \exp(kt) + \exp(-kt)$, $S(t) = \exp(kt) - \exp(-kt)$라 하면
$$
\begin{aligned}
\xi_1(t) &= \frac{2c}{C(t)}, \quad \xi_2(t) = \frac{c\,S(t)}{C(t)}, \\
\xi_3(t) &= \frac{1}{\sqrt{3}}\xi_1(t)
\end{aligned}
$$
은 오일러 방정식의 해입니다. $C' = kS$, $S' = kC$이고 $C^2 - S^2 = 4$이므로 $\xi_2' = 4ck/C^2 = \tfrac{1}{\sqrt{3}}\xi_1^2 = \xi_3\xi_1$이고, $\xi_1' = -2ckS/C^2 = -\tfrac{1}{\sqrt{3}}\xi_1\xi_2 = -\xi_2\xi_3$, $\xi_3' = -\tfrac{1}{3}\xi_1\xi_2$입니다. $\xi_2$는 순증가이므로 이 해는 주기해가 아닙니다. $t$가 커지면 $ce_2$에, $t$가 작아지면 $-ce_2$에 한없이 다가갑니다. $\mathcal{S}(x) = 2I_2\mathcal{T}(x)$인 경우입니다.
:::

## 확인 질문

:::check[$\mathsf{I} = \operatorname{diag}(1, 2, 2)$이고 $x = (1, 1, 0)$이면 $\varphi_x$의 주기는 얼마인가?]
$x_1' = 0$이므로 $x_1 = 1$입니다. $2x_2' = (2 - 1)x_3x_1 = x_3$이고 $2x_3' = (1 - 2)x_1x_2 = -x_2$이므로 $(x_2, x_3) = (\cos(t/2), -\sin(t/2))$입니다. 가장 작은 주기는 $4\pi$입니다. 두 주관성모멘트가 같으므로 평형점이 아닌 해가 모두 주기해라는 (6)과 맞습니다.
:::

:::check[$\Omega$의 주기가 $T$이면 자유 회전 $R$도 시간 $T$마다 처음 방향으로 돌아오는가?]
일반적으로는 아닙니다. $Q = R(T)R(0)^T$라 하면 $R(t + T)$와 $QR(t)$는 몸에서 본 각속도가 같고 $t = 0$에서 같으므로, 모든 $t$에서 $R(t + T) = QR(t)$입니다. $\Lambda = R(0)\,\mathsf{I}\,\Omega(0) = R(T)\,\mathsf{I}\,\Omega(0)$이므로 $Q\Lambda = \Lambda$입니다. $\Omega \ne 0$이면 $\Lambda \ne 0$이고, 물체는 시간 $T$마다 $\Lambda$ 방향의 축 둘레로 일정한 각만큼 더 돌아가 있습니다. 그 각이 $2\pi$의 정수배일 때만 $R$도 $T$마다 되풀이됩니다.
:::
