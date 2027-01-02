---
title: 고유함수로 푸는 슈뢰딩거 방정식
title_en: Solving the Schrödinger Equation by Eigenfunctions
aliases: [슈뢰딩거 방정식의 고유함수 전개, 정상상태의 겹침으로 풀기, 유계 영역의 슈뢰딩거 방정식, eigenfunction expansion for the Schrödinger equation, superposition of stationary states]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "35P10", "47D08"]
level: grad
summary: "유계 열린집합에 갇힌 입자의 슈뢰딩거 방정식을 해밀토니언의 고유함수로 펼쳐 푼다. 고유함수마다 위상만 돈다. 이 급수가 유니터리 군을 정한다는 것과 생성작용소의 정의역, 에너지의 보존, 해의 유일성, 처음 상태로 거의 되돌아온다는 것을 증명한다."
requires: [unitary-groups-and-their-generators, complex-l2-and-sobolev-spaces, eigenvalues-of-a-compactly-embedded-form, rellich-theorem, sobolev-space-h1-zero, orthonormal-basis-of-a-hilbert-space, orthonormal-family, pigeonhole-principle, schrodinger-equation-and-probability-current, free-schrodinger-equation, eigenfunction-expansion-for-the-poisson-equation]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 1, Example 1.3 (p.13); Chapter 2, Two dimensions 2. Disk, (a) Dirichlet BC (p.17); Chapter 4, Discrete spectral theorem, Hypotheses 와 Theorem 4.1 (pp.28–29); Chapter 5, Dirichlet Laplacian (pp.33–34); Chapter 15, Spectral decomposition (p.88)"
    checked: original
    note: "Theorem 4.1 은 콤팩트하게 들어가는 힐베르트 공간 위의 대칭이고 타원인 형식에 고유벡터의 정규직교 기저가 있다는 정리이고, 5장은 그것을 디리클레 라플라시안에 쓴다. 출처는 λ_j + 1 로 밀어서 형식을 양수로 만든다. 여기서는 유계 퍼텐셜까지 넣으려고 β + 1/2 만큼 민다. 출처의 작용소는 −Δ 이고 여기의 작용소는 −½Δ + V 이다. 고유함수마다 위상을 곱해 더하는 해의 급수는 Example 1.3 에 형식적인 계산으로 있다. 예시 '원판에 갇힌 입자가 출렁이는 주기'는 2장의 원판과 같은 대상이고, 반례 '공간 전체에서는 고유함수가 하나도 없다'는 15장과 같은 대상이다. 시간에 따르는 부분 (2)–(5)의 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[8.3] 절, 식 (8.12)–(8.17), p. 43"
    checked: original
    note: "해밀토니언의 고유상태로 처음 상태를 펼치고 저마다 위상을 곱해 더하는 식을 적는다. 단계 2와 단계 3이 이것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이고, $V : \Omega \to \mathbb{R}$는 유계이며 상자마다 적분가능하다. $\Omega$가 연결일 필요는 없다. 공간과 $\mathsf{M}_V$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고, $u, v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$에 대하여
$$
\begin{aligned}
\mathfrak{a}(u, v) &= \frac12\sum_{j=1}^{n}\langle \mathsf{D}_ju, \mathsf{D}_jv \rangle \\
&\quad + \langle \mathsf{M}_Vu, v \rangle
\end{aligned}
$$
로 둔다.

**쓸 수 있는 때.** 입자가 유계인 영역에 갇혀 있고(경계에서 $0$), 퍼텐셜이 시각에 따라 변하지 않는 유계 실함수일 때이다.

**절차.**

- (단계 1) 고윳값 문제 $-\frac12\operatorname{lap}\varphi + V\varphi = \lambda\varphi$를 경계에서 $0$이라는 조건으로 풀어, 노름이 $1$인 고유함수 $e_k$와 고윳값 $\lambda_k$를 모두 찾는다.
- (단계 2) 처음 상태의 계수 $c_k = \langle u_0, e_k \rangle$를 구한다.
- (단계 3) $c_k$에 $e^{-i\lambda_kt}$를 곱해 더한다. 앞의 $N$개만 더하면 오차의 제곱은 모든 시각에서 $\sum_{k > N}|c_k|^2$이다.

**안 되는 때.** 영역이 유계가 아니면 고유함수가 모자랄 수 있다. 고유함수를 모르면 단계 1에서 막힌다. $V$가 시각에 따라 변하면 계수마다 따로 풀리지 않는다. 열방정식과 달리 시간이 지나도 급수가 더 빨리 수렴하지 않는다.

이 방법은 다음 사실에 기댄다.

1. (**고유함수의 기저**) 무한히 커지는 실수열 $\lambda_1 \le \lambda_2 \le \cdots$와 $\mathbf{H}^1_0(\Omega; \mathbb{C})$의 실수인 원소 $e_1, e_2, \dots$가 있어, $e_k$들은 서로 다르고 $\{e_k : k \in \mathbb{N}\}$은 $\mathbf{L}^2(\Omega; \mathbb{C})$의 정규직교 기저이며, 모든 $k$와 $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$에서
   $$
   \mathfrak{a}(e_k, v) = \lambda_k\langle e_k, v \rangle
   $$
   이다. 아래에서 이런 $(\lambda_k)$, $(e_k)$를 하나 정한다.

2. (**유니터리 군과 생성작용소**) $t \in \mathbb{R}$, $u \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여
   $$
   U(t)u = \sum_{k=1}^{\infty}e^{-i\lambda_kt}\langle u, e_k \rangle e_k
   $$
   로 두면 $U$는 $\mathbf{L}^2(\Omega; \mathbb{C})$의 [[unitary-groups-and-their-generators|유니터리 군]]이다. 그 생성작용소를 $A$라 하자.
   - (i) $D(A) \subseteq \mathbf{H}^1_0(\Omega; \mathbb{C})$이고, $u \in D(A)$, $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이면
     $$
     \begin{aligned}
     \langle Au, v \rangle &= \frac12\sum_{j=1}^{n}\langle \mathsf{D}_ju, \mathsf{D}_jv \rangle \\
     &\quad + \langle \mathsf{M}_Vu, v \rangle
     \end{aligned}
     $$
     이다.
   - (ii) $u, f \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여, $u \in D(A)$이고 $Au = f$인 것은 정확히 $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이고 모든 $\varphi \in C_c^\infty(\Omega; \mathbb{C})$에서
     $$
     \begin{aligned}
     &-\frac12\langle u, J\operatorname{lap}\varphi \rangle \\
     &\quad + \langle \mathsf{M}_Vu, J\varphi \rangle = \langle f, J\varphi \rangle
     \end{aligned}
     $$
     일 때이다. 따라서 $A$와 $U$는 (1)의 기저를 어떻게 잡아도 같다.
   - (iii) $t$에서의 값이 $U(t)u_0$인 함수가 C¹인 것은 정확히 $u_0 \in D(A)$, 곧 $\sum_{k=1}^{\infty}\lambda_k^2|\langle u_0, e_k \rangle|^2 < \infty$일 때이다. 이때 $u(t) = U(t)u_0$은 모든 $t$에서 $D(A)$에 들고 $iu'(t) = Au(t)$이다.

3. (**에너지**) $u \in \mathbf{L}^2(\Omega; \mathbb{C})$가 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에 드는 것은 정확히 $\sum_{k=1}^{\infty}|\lambda_k||\langle u, e_k \rangle|^2 < \infty$일 때이다. 이때 모든 $t$에서 $U(t)u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이고, (2)의 급수는 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서도 수렴하며, $t$에서의 값이 $U(t)u$인 함수는 $\mathbf{H}^1_0(\Omega; \mathbb{C})$의 노름으로도 연속이고
   $$
   \begin{aligned}
   &\mathfrak{a}(U(t)u, U(t)u) = \mathfrak{a}(u, u) \\
   &\quad = \sum_{k=1}^{\infty}\lambda_k|\langle u, e_k \rangle|^2
   \end{aligned}
   $$
   이다.

4. (**유일성**) $I$가 $0$을 원소로 갖고 점을 둘 이상 갖는 구간이고 $u : I \to \mathbf{L}^2(\Omega; \mathbb{C})$가 연속이라 하자. 모든 $k$에서 $\langle u(t), e_k \rangle$가 $I$에서 미분가능하고
   $$
   i\frac{d}{dt}\langle u(t), e_k \rangle = \lambda_k\langle u(t), e_k \rangle
   $$
   이면 모든 $t \in I$에서 $u(t) = U(t)u(0)$이다. 특히 모든 $t$에서 $u(t) \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이고 모든 $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$에서 $i\frac{d}{dt}\langle u(t), v \rangle = \mathfrak{a}(u(t), v)$이면 그렇다.

5. (**거의 되돌아온다**) $u \in \mathbf{L}^2(\Omega; \mathbb{C})$이고 $\varepsilon, T > 0$이면 $\lVert U(t)u - u \rVert < \varepsilon$인 $t > T$가 있다.
:::

:::english
Let $n$ be a natural number, $\Omega \subseteq \mathbb{R}^n$ a nonempty bounded open set (not necessarily connected), and $V : \Omega \to \mathbb{R}$ bounded and integrable on every box. For $u, v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ put
$$
\begin{aligned}
\mathfrak{a}(u, v) &= \frac12\sum_{j=1}^{n}\langle \mathsf{D}_ju, \mathsf{D}_jv \rangle \\
&\quad + \langle \mathsf{M}_Vu, v \rangle.
\end{aligned}
$$

**When it applies.** The particle is confined to a bounded region (zero on the boundary) and the potential is a bounded real function that does not depend on time.

**Procedure.** (Step 1) Solve $-\frac12\operatorname{lap}\varphi + V\varphi = \lambda\varphi$ with zero boundary values and find all normalised eigenfunctions $e_k$ and eigenvalues $\lambda_k$. (Step 2) Compute $c_k = \langle u_0, e_k \rangle$. (Step 3) Multiply $c_k$ by $e^{-i\lambda_kt}$ and sum. If only the first $N$ terms are kept, the square of the error is $\sum_{k > N}|c_k|^2$ at every time.

**When it fails.** On an unbounded region there may be too few eigenfunctions. If the eigenfunctions are unknown, Step 1 is stuck. If $V$ depends on time the coefficients do not decouple. Unlike for the heat equation, the series does not converge faster as time goes on.

The method rests on the following facts.

1. (**Basis of eigenfunctions**) There are real numbers $\lambda_1 \le \lambda_2 \le \cdots$ tending to infinity and distinct real elements $e_1, e_2, \dots$ of $\mathbf{H}^1_0(\Omega; \mathbb{C})$ such that $\{e_k\}$ is an orthonormal basis of $\mathbf{L}^2(\Omega; \mathbb{C})$ and $\mathfrak{a}(e_k, v) = \lambda_k\langle e_k, v \rangle$ for all $k$ and all $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$. Fix such a choice.

2. (**Unitary group and generator**) $U(t)u = \sum_{k=1}^{\infty}e^{-i\lambda_kt}\langle u, e_k \rangle e_k$ defines a unitary group on $\mathbf{L}^2(\Omega; \mathbb{C})$. Let $A$ be its generator.
   - (i) $D(A) \subseteq \mathbf{H}^1_0(\Omega; \mathbb{C})$, and $\langle Au, v \rangle = \frac12\sum_{j}\langle \mathsf{D}_ju, \mathsf{D}_jv \rangle + \langle \mathsf{M}_Vu, v \rangle$ for $u \in D(A)$ and $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$.
   - (ii) For $u, f \in \mathbf{L}^2(\Omega; \mathbb{C})$ we have $u \in D(A)$ and $Au = f$ exactly when $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ and $-\frac12\langle u, J\operatorname{lap}\varphi \rangle + \langle \mathsf{M}_Vu, J\varphi \rangle = \langle f, J\varphi \rangle$ for all $\varphi \in C_c^\infty(\Omega; \mathbb{C})$. Hence $A$ and $U$ do not depend on the choice of the basis in (1).
   - (iii) The map with value $U(t)u_0$ at $t$ is C¹ exactly when $u_0 \in D(A)$, that is, when $\sum_k\lambda_k^2|\langle u_0, e_k \rangle|^2 < \infty$. Then $u(t) = U(t)u_0$ lies in $D(A)$ for all $t$ and $iu'(t) = Au(t)$.

3. (**Energy**) An element $u \in \mathbf{L}^2(\Omega; \mathbb{C})$ lies in $\mathbf{H}^1_0(\Omega; \mathbb{C})$ exactly when $\sum_k|\lambda_k||\langle u, e_k \rangle|^2 < \infty$. Then $U(t)u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ for all $t$, the series in (2) converges in $\mathbf{H}^1_0(\Omega; \mathbb{C})$ as well, the map with value $U(t)u$ at $t$ is continuous in the norm of $\mathbf{H}^1_0(\Omega; \mathbb{C})$, and $\mathfrak{a}(U(t)u, U(t)u) = \mathfrak{a}(u, u) = \sum_k\lambda_k|\langle u, e_k \rangle|^2$.

4. (**Uniqueness**) Let $I$ be an interval with at least two points containing $0$ and $u : I \to \mathbf{L}^2(\Omega; \mathbb{C})$ continuous. If for every $k$ the function $\langle u(t), e_k \rangle$ is differentiable on $I$ with $i\frac{d}{dt}\langle u(t), e_k \rangle = \lambda_k\langle u(t), e_k \rangle$, then $u(t) = U(t)u(0)$ on $I$. This holds in particular if $u(t) \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ for all $t$ and $i\frac{d}{dt}\langle u(t), v \rangle = \mathfrak{a}(u(t), v)$ for all $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$.

5. (**Almost return**) For $u \in \mathbf{L}^2(\Omega; \mathbb{C})$ and $\varepsilon, T > 0$ there is $t > T$ with $\lVert U(t)u - u \rVert < \varepsilon$.
:::

## 직관

행렬 $A$가 대칭이면 연립방정식 $iu' = Au$는 고유벡터의 방향마다 따로 풀립니다. 방향 $e_k$의 성분은 $ic_k' = \lambda_kc_k$를 만족하므로 $e^{-i\lambda_kt}$만큼 위상이 돌 뿐입니다. 유계인 영역에서는 해밀토니언 $-\frac12\operatorname{lap} + V$도 무한히 큰 대칭행렬처럼 다룰 수 있습니다. 고유벡터가 기저를 이루기 때문입니다.

고유함수 하나로 이루어진 상태는 확률밀도가 변하지 않습니다. 정상상태입니다. 움직임은 에너지가 다른 정상상태를 둘 이상 겹칠 때 생기고, 두 상태의 에너지 차가 $\omega$이면 확률밀도는 주기 $2\pi/\omega$로 출렁입니다. 원자가 내는 빛의 진동수가 에너지의 차로 정해지는 것을 떠올리면 됩니다.

열방정식에서는 계수에 $e^{-\lambda_kt}$가 곱해져 높은 항이 빨리 사라집니다. 여기서는 절댓값이 $1$인 수가 곱해져 어느 항도 사라지지 않습니다. 그래서 거친 처음 상태는 매끄러워지지 않고, 급수를 몇 항까지 더할지는 처음 상태가 정합니다. 사라지지 않고 돌기만 하므로 오래 기다리면 중요한 위상이 모두 제자리 가까이에 올 때가 있습니다. (5)가 그 말입니다.

(2)의 (iii)은 방정식을 글자 그대로 만족하는 처음 상태를 정합니다. 매끄럽기만 해서는 모자라고 경계에서 $0$이어야 합니다. $D(A)$에 들지 않는 처음 상태에서도 $U(t)u_0$은 정해지고 (4)의 뜻으로는 여전히 해입니다.

## 증명

:::idea
$V$가 음수여도 상수를 더하면 형식이 양수가 된다. 콤팩트하게 들어가는 공간의 고윳값 정리를 실수 공간에서 쓰고 복소화한다. 그다음은 모두 계수의 계산이다. (5)는 비둘기집 원리이다.
:::

:::hint
(2)에서는 $v = e_k$를 넣어 $\lambda_k\langle u, e_k \rangle = \langle f, e_k \rangle$를 얻는다. 거꾸로 갈 때에는 $\sum\lambda_k^2|c_k|^2 < \infty$에서 $\sum|\lambda_k||c_k|^2 < \infty$가 나온다는 것을 쓴다.
:::

:::proof
$|V| \le \beta$인 실수 $\beta \ge 0$을 잡고 $c = \beta + \frac12$로 둔다. $\langle \mathsf{M}_Vu, u \rangle$의 절댓값은 $\beta\lVert u \rVert^2$ 이하이다.

**1의 증명.** 실수 공간 $\mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
a(v, w) &= \frac12\sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_jw \rangle \\
&\quad + \langle \mathsf{M}_Vv, w \rangle + c\langle v, w \rangle
\end{aligned}
$$
로 둔다. $a$는 두 자리에서 각각 선형이고 대칭이며 유계이고
$$
\begin{aligned}
a(v, v) &\ge \frac12\sum_{j=1}^{n}\lVert \mathsf{D}_jv \rVert^2 + \frac12\lVert v \rVert^2 \\
&= \frac12\lVert v \rVert_{\mathbf{H}^1}^2
\end{aligned}
$$
이다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (2)에 의해 $\mathbf{H}^1_0(\Omega)$는 가분 힐베르트 공간이고 $\mathbf{L}^2(\Omega)$에서 조밀하다. 서로 만나지 않는 공 안에 서포트를 갖는 $0$이 아닌 $C_c^\infty(\Omega)$의 함수가 무한히 많고 이들은 서로 직교하므로 $\mathbf{H}^1_0(\Omega)$는 무한차원이다. 포함 사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$는 [[rellich-theorem|렐리히 정리]]의 (1)에 의해 콤팩트이다. 따라서 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (1)이 주는 고유계 $(\mu_k)$, $(e_k)$가 있고, 그 항목의 (3)에 의해 $\{e_k\}$는 $\mathbf{L}^2(\Omega)$의 정규직교 기저이다. $\mu_k > 0$이고 $(\mu_k)$는 무한히 커진다.

$\lambda_k = \mu_k - c$로 둔다. [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (1)의 (ii)에 의해 $\{e_k\}$는 $\mathbf{L}^2(\Omega; \mathbb{C})$의 정규직교 기저이다. $v$가 실수인 원소이면 $\mathfrak{a}(e_k, v) + c\langle e_k, v \rangle = a(v, e_k) = \mu_k\langle e_k, v \rangle$이므로 등식이 성립하고, 일반의 $v$에서는 실수부와 허수부의 등식을 더하면 된다.

**3의 앞부분의 증명.** $u \in \mathbf{L}^2(\Omega; \mathbb{C})$이고 $c_k = \langle u, e_k \rangle$라 하자. $e_k$가 실수인 원소이므로 $\operatorname{Re}c_k = \langle \operatorname{Re}u, e_k \rangle$, $\operatorname{Im}c_k = \langle \operatorname{Im}u, e_k \rangle$이다. [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (4)의 (ii)를 $\operatorname{Re}u$와 $\operatorname{Im}u$에 쓰면, $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$인 것은 정확히 $\sum\mu_k|c_k|^2 < \infty$일 때이고, 그때 $\sum c_ke_k$는 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 $u$로 수렴한다. $\bigl|\mu_k - |\lambda_k|\bigr| \le c$이고 $\sum|c_k|^2 < \infty$이므로 이 조건은 $\sum|\lambda_k||c_k|^2 < \infty$와 같다.

$U(t)u$의 계수는 절댓값이 $c_k$와 같으므로 $U(t)u$도 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에 들고 그 급수도 거기에서 수렴한다. $\mathfrak{a}$는 연속이므로
$$
\begin{aligned}
&\mathfrak{a}(U(t)u, U(t)u) \\
&\ = \sum_{k=1}^{\infty}e^{-i\lambda_kt}c_k\,\mathfrak{a}(e_k, U(t)u) \\
&\ = \sum_{k=1}^{\infty}\lambda_k|c_k|^2
\end{aligned}
$$
이다.

**3의 연속성의 증명.** $w \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이면 $\frac12\lVert w \rVert_{\mathbf{H}^1}^2 \le \mathfrak{a}(w, w) + c\lVert w \rVert^2 = \sum\mu_k|\langle w, e_k \rangle|^2$이다. 그래서
$$
\begin{aligned}
&\lVert U(t)u - U(s)u \rVert_{\mathbf{H}^1}^2 \\
&\ \le 2\sum_{k=1}^{\infty}\mu_k\bigl|e^{-i\lambda_kt} - e^{-i\lambda_ks}\bigr|^2|c_k|^2
\end{aligned}
$$
이다. 항마다 $4\mu_k|c_k|^2$ 이하이고 그 합이 유한하므로, $\varepsilon > 0$마다 꼬리를 $\varepsilon$ 아래로 만드는 $K$를 잡고 앞의 $K$개에서 $s$를 $t$로 보내면 오른쪽이 $0$으로 간다.

**2의 증명.** [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (6)의 (iii)을 기저 $\{e_k\}$와 $\lambda(e_k) = \lambda_k$에 쓰면 $U$는 유니터리 군이고, $D(A)$는 $\sum\lambda_k^2|c_k|^2 < \infty$인 $u$ 전체이며 $Au = \sum\lambda_kc_ke_k$이다.

(i) $u \in D(A)$이면 $2|\lambda_k| \le 1 + \lambda_k^2$이므로 $\sum|\lambda_k||c_k|^2 < \infty$이고 $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이다. 그 급수가 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 수렴하므로 $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$에 대하여
$$
\begin{aligned}
\mathfrak{a}(u, v) &= \sum_{k=1}^{\infty}c_k\,\mathfrak{a}(e_k, v) \\
&= \sum_{k=1}^{\infty}\lambda_kc_k\langle e_k, v \rangle = \langle Au, v \rangle
\end{aligned}
$$
이다.

(ii) $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$라 하자. 약한 도함수의 뜻([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (i))에서 $\langle \mathsf{D}_ju, J\partial_j\varphi \rangle = -\langle u, J\partial_j\partial_j\varphi \rangle$이므로, (ii)의 등식은 $\mathfrak{a}(u, J\varphi) = \langle f, J\varphi \rangle$와 같다. 양쪽이 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서 연속이고 $J\varphi$들이 거기에서 조밀하므로(같은 항목의 (5)의 (ii)) 이것은 다시 모든 $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$에서 $\mathfrak{a}(u, v) = \langle f, v \rangle$라는 것과 같다. $u \in D(A)$이고 $Au = f$이면 (i)에 의해 그렇다. 거꾸로 그렇다고 하고 $v = e_k$를 넣자. $\mathfrak{a}(u, e_k) = \overline{\mathfrak{a}(e_k, u)} = \lambda_kc_k$이므로 $\lambda_kc_k = \langle f, e_k \rangle$이다. $f$의 계수의 제곱의 합은 유한하므로 $u \in D(A)$이고 $Au = f$이다. 오른쪽 조건에는 기저가 나오지 않으므로 $A$는 기저에 상관없이 정해지고, [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (4)에 의해 $U$도 그렇다.

(iii) $U(t)u_0$이 C¹이면 $t = 0$에서 미분가능하므로 생성작용소의 정의에 의해 $u_0 \in D(A)$이다. 거꾸로는 같은 항목의 (1)의 (iii)이다.

**4의 증명.** $b_k(t) = e^{i\lambda_kt}\langle u(t), e_k \rangle$의 도함수는 $0$이다. 그래서 $\langle u(t), e_k \rangle = e^{-i\lambda_kt}\langle u(0), e_k \rangle = \langle U(t)u(0), e_k \rangle$이고, $\{e_k\}$가 정규직교 기저이므로 $u(t) = U(t)u(0)$이다. 뒤의 주장은 $v = e_k$를 넣고 $\mathfrak{a}(u(t), e_k) = \lambda_k\langle u(t), e_k \rangle$를 쓰면 나온다.

**5의 증명.** $c_k = \langle u, e_k \rangle$라 하고 $\sum_{k > K}|c_k|^2 < \frac{\varepsilon^2}{16}$인 자연수 $K$와 $\frac{2\pi}{M}\lVert u \rVert \le \frac{\varepsilon}{2}$인 자연수 $M$을 잡는다. $T' = T + 1$로 두고, $j = 0, 1, \dots, M^K$마다 $k \le K$에서 $\lambda_kjT'$을 $2\pi$로 나눈 나머지가 $[0, 2\pi)$를 똑같이 나눈 $M$개의 구간 가운데 몇째에 드는지를 적은 $K$개의 번호를 붙인다. 번호의 묶음은 $M^K$가지이므로 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 묶음이 같은 $j < j'$이 있다. $t = (j' - j)T'$으로 두면 $t > T$이고, $k \le K$마다 $\lambda_kt$는 $2\pi$의 어떤 정수배와의 차가 $\frac{2\pi}{M}$ 이하이므로 $|e^{-i\lambda_kt} - 1| \le \frac{2\pi}{M}$이다. 따라서
$$
\begin{aligned}
&\lVert U(t)u - u \rVert^2 \\
&\ = \sum_{k=1}^{\infty}|e^{-i\lambda_kt} - 1|^2|c_k|^2 \\
&\ \le \frac{4\pi^2}{M^2}\lVert u \rVert^2 + 4\sum_{k > K}|c_k|^2 \\
&\ < \frac{\varepsilon^2}{4} + \frac{\varepsilon^2}{4} < \varepsilon^2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[원판에 갇힌 입자가 출렁이는 주기]
$\Omega$가 평면의 반지름 $1$인 원판이고 $V = 0$이라 합시다. [[eigenfunction-expansion-for-the-poisson-equation|푸아송 방정식의 고유함수 전개]]의 (3)의 (ii)에 의해 $-\operatorname{lap}$의 고윳값은 베셀 함수 $J_m$의 $k$번째 양의 영점 $j_{m,k}$의 제곱입니다. 여기의 $\lambda$는 그 절반입니다. $j_{0,1} = 2.4048$, $j_{1,1} = 3.8317$이므로 가장 낮은 두 값은 $2.8916$과 $7.3410$입니다.

처음 상태가 중심에 대칭인 첫째 고유함수와 $J_1(j_{1,1}r)\cos\theta$ 꼴의 둘째 고유함수를 같은 몫으로 겹친 것이면 확률밀도는 주기 $2\pi/(7.3410 - 2.8916) = 1.412$로 출렁입니다. 가운데에 있던 봉우리가 한쪽으로 쏠렸다가 반대쪽으로 쏠리는 움직임이고, 시각 $1.412$마다 처음 확률밀도가 정확히 돌아옵니다.
:::

:::example[세 상태를 겹치면 거의 돌아온다]
앞의 원판에서 셋째 에너지 $j_{2,1}^2/2 = 13.1873$까지 겹칩시다. 가장 낮은 상태에 대한 위상의 차는 $4.4494t$와 $10.2957t$입니다. $t = 1.412$의 $86$배인 $121.44$에서 첫째는 정확히 $2\pi$의 배수이고 둘째는 $2\pi$의 배수와 $0.0035$쯤 다릅니다. 확률밀도는 처음과 거의 구별되지 않습니다. (5)는 상태를 몇 개 겹치든 이런 시각이 얼마든지 늦게 있다고 말합니다. 얼마나 기다려야 하는지는 상태의 수가 늘면 매우 길어질 수 있습니다.
:::

:::counterexample[퍼텐셜이 실수가 아니면 확률이 보존되지 않는다]
$V = -i$(상수)라 하고 $V = 0$일 때의 군을 $U$라 합시다. $e^{-t}U(t)u_0$은 $i\partial_tu = -\frac12\operatorname{lap}u - iu$의 해이고 노름은 $e^{-t}\lVert u_0 \rVert$로 줄어듭니다. 입자가 흡수되는 모형으로는 쓸모가 있지만, 위상만 도는 급수도 유니터리 군도 아닙니다. 위의 증명에서는 형식이 대칭이라는 데에서 $V$가 실수인 것을 썼습니다.
:::

:::counterexample[공간 전체에서는 고유함수가 하나도 없다]
$\Omega = \mathbb{R}^n$이고 $V = 0$이면 군은 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 $U_0$입니다. 고유벡터 $u$가 있다면 모든 $t$에서 $U_0(t)u = e^{-i\lambda t}u$이고, 푸리에 변환을 하면 $(\frac12\lVert 2\pi\xi \rVert^2 - \lambda)\mathbf{F}u = 0$입니다. 괄호 안이 $0$인 점은 구면이나 한 점, 또는 공집합이므로 $\mathbf{F}u = 0$이고 $u = 0$입니다. 정상상태를 겹쳐 푸는 방법은 시작도 하지 못하고, 그 자리를 푸리에 변환이 맡습니다.
:::

## 확인 질문

:::check[급수를 $N$항까지 더한 것의 오차가 시각 $0$에 $10^{-3}$이었다면, 시각 $100$의 오차는?]
똑같이 $10^{-3}$입니다. 오차의 제곱은 $\sum_{k > N}|e^{-i\lambda_kt}c_k|^2 = \sum_{k > N}|c_k|^2$이고 $t$가 나오지 않습니다. 열방정식이라면 오차가 지수함수의 빠르기로 줄었을 것입니다.
:::

:::check[$V$에 상수 $\gamma$를 더하면 무엇이 달라지는가?]
고유함수는 그대로이고 고윳값이 모두 $\gamma$만큼 커집니다. 그래서 해에 $e^{-i\gamma t}$가 곱해질 뿐이고 확률밀도는 같습니다. 관측되는 것은 에너지의 차이입니다.
:::
