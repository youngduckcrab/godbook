---
title: 자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기
title_en: Solving the Free Schrödinger Equation by the Fourier Transform
aliases: [자유 슈뢰딩거 방정식, 자유 슈뢰딩거 군, 자유 입자의 유니터리 군, free Schrödinger equation, free Schrödinger group, free particle]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "35B30", "42B10"]
level: grad
summary: 공간 전체에서 퍼텐셜이 없는 슈뢰딩거 방정식을 푸리에 변환으로 푼다. 해는 주파수마다 위상만 도는 유니터리 군이고 모든 소볼레프 노름을 지킨다. 처음값이 충분히 매끄러우면 고전적 해가 되고, 약한 뜻의 해는 외력이 있어도 하나뿐이며, 운동량과 운동에너지가 보존되고 해는 시간이 지나도 더 매끄러워지지 않는다.
requires: [schrodinger-equation-and-probability-current, unitary-groups-and-their-generators, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, sobolev-spaces-on-rn-by-fourier, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, fourier-inversion-on-rn, rapidly-decreasing-functions-on-rn, complex-valued-integrals-over-open-sets, derivative-of-complex-exponential, interval, heat-semigroup]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[25.2] 절, 식 (25.4)–(25.11), pp. 118–119"
    checked: original
    note: "출처는 질량이 1 인 자유 입자의 시간 변화를 운동량마다의 위상 인자로 적고 푸리에 역변환으로 핵을 구한다. 이 항목은 앞부분에 해당하고, 정의역과 매끄러움과 유일성에 관한 진술과 증명은 이 사이트에서 썼다."
  - ref: komech-lectures-on-quantum-mechanics
    loc: "연습문제 5.7, p. 45"
    checked: original
    note: "자유 슈뢰딩거 방정식에서 운동량이 k* 둘레에 모인 파동묶음이 운동량 k* 인 비상대론적 자유 입자처럼 움직인다는 것을 보이게 하는 문제이다. 이 항목의 푸리에 쪽의 식이 그 출발점이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$와 함수 $f$가 정하는 원소 $Jf = J_{\mathbb{R}^n}f$, 약한 편도함수 $\mathsf{D}_ju$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고, 노름과 내적에 첨자가 없으면 이 공간의 것이다. 유계가 아니어도 되는 함수 $g$를 곱하는 $\mathsf{M}_g$와 그 정의역 $D(\mathsf{M}_g)$는 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]], $\mathbf{F}$와 $m(\mathsf{D}) = \mathbf{F}^{-1}\mathsf{M}_m\mathbf{F}$는 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]], $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$와 그 노름 $\lVert \cdot \rVert_s$는 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간 𝐇^s(ℝⁿ)]], 유니터리 군과 생성작용소는 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]], $\mathsf{F}f$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], $\mathcal{S}(\mathbb{R}^n)$은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 것이다.

$u \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$에 대하여 $A_0u = -\frac12\sum_{j=1}^{n}\mathsf{D}_j\mathsf{D}_ju$로 두고, $t \in \mathbb{R}$마다
$$
U_0(t) = \mathbf{F}^{-1}\,\mathsf{M}_{\exp(-2\pi^2it\lVert \xi \rVert^2)}\,\mathbf{F}
$$
로 둔다. 다음이 성립한다.

1. (**자유 슈뢰딩거 군**) $U_0$은 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$의 유니터리 군이고, 그 생성작용소는 정의역이 $\mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$인 $A_0$이다.
2. (**고전적 해**)
   - (i) $f \in \mathcal{S}(\mathbb{R}^n)$이고
     $$
     \begin{aligned}
     &u(x, t) = \int_{\mathbb{R}^n}\mathsf{F}f(\xi) \\
     &\quad \cdot e^{2\pi i\langle x, \xi \rangle - 2\pi^2it\lVert \xi \rVert^2}\,d\xi
     \end{aligned}
     $$
     이면 $u$는 $\mathbb{R}^{n+1}$에서 매끄럽고 $V = 0$인 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식]]의 해이며 $u(x, 0) = f(x)$이다. 모든 $t$에서 $u(\cdot, t) \in \mathcal{S}(\mathbb{R}^n)$이고 $U_0(t)Jf = Ju(\cdot, t)$이다.
   - (ii) $s > \frac n2 + 2$이고 $u_0 \in \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$이면, 모든 $t$에서 $U_0(t)u_0 = Ju(\cdot, t)$인 연속함수 $u : \mathbb{R}^{n+1} \to \mathbb{C}$가 정확히 하나 있고, $u$는 $\mathbb{R}^{n+1}$에서 $V = 0$인 슈뢰딩거 방정식의 해이다.
3. (**약한 해의 유일성**) $I$가 $0$을 원소로 갖고 점을 둘 이상 갖는 [[interval|구간]]이고 $F : I \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$가 연속이라 하자. 연속인 $u : I \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$가 모든 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에 대하여 $I$에서
   $$
   \begin{aligned}
   &i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
   &\ = -\frac12\langle u(t), J\operatorname{lap}\varphi \rangle \\
   &\quad + \langle F(t), J\varphi \rangle
   \end{aligned}
   $$
   를 만족하는 것은 정확히 모든 $t \in I$에서
   $$
   \begin{aligned}
   u(t) &= U_0(t)u(0) \\
   &\quad - i\int_0^tU_0(t - s)F(s)\,ds
   \end{aligned}
   $$
   일 때이다.
4. (**보존되는 양**) $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$라 하자.
   - (i) $m : \mathbb{R}^n \to \mathbb{C}$가 유계이고 상자마다 적분가능하면 $m(\mathsf{D})U_0(t) = U_0(t)m(\mathsf{D})$이고 $\langle m(\mathsf{D})U_0(t)u, U_0(t)u \rangle = \langle m(\mathsf{D})u, u \rangle$이다.
   - (ii) $\mathsf{D}_ju$가 있으면 $\mathsf{D}_jU_0(t)u$도 있고 $\mathsf{D}_jU_0(t)u = U_0(t)\mathsf{D}_ju$이다. 따라서 $\langle -i\mathsf{D}_jU_0(t)u, U_0(t)u \rangle$와 $\lVert \mathsf{D}_jU_0(t)u \rVert$는 $t$에 따라 변하지 않는다.
5. (**더 매끄러워지지 않는다**) $s \ge 0$이고 $t \in \mathbb{R}$이면, $U_0(t)u \in \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$인 것은 정확히 $u \in \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$일 때이고 그때 $\lVert U_0(t)u \rVert_s = \lVert u \rVert_s$이다.
:::

:::english
Let $n$ be a natural number. The spaces $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ and $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, the element $Jf = J_{\mathbb{R}^n}f$ given by a function $f$ and the weak derivatives $\mathsf{D}_ju$ are those of the entry on complex $\mathbf{L}^2$ and Sobolev spaces. Norms and inner products without a subscript belong to this space. The operator $\mathsf{M}_g$ of multiplication by a possibly unbounded function $g$ and its domain $D(\mathsf{M}_g)$, the transform $\mathbf{F}$ and $m(\mathsf{D}) = \mathbf{F}^{-1}\mathsf{M}_m\mathbf{F}$, the spaces $\mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$ with norm $\lVert \cdot \rVert_s$, unitary groups and generators, $\mathsf{F}f$ and $\mathcal{S}(\mathbb{R}^n)$ are those of their entries.

For $u \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$ let $A_0u = -\frac12\sum_{j=1}^{n}\mathsf{D}_j\mathsf{D}_ju$, and for $t \in \mathbb{R}$ let
$$
U_0(t) = \mathbf{F}^{-1}\,\mathsf{M}_{\exp(-2\pi^2it\lVert \xi \rVert^2)}\,\mathbf{F}.
$$
The following hold.

1. (The free Schrödinger group) $U_0$ is a unitary group on $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, and its generator is $A_0$ with domain $\mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$.
2. (Classical solutions)
   - (i) If $f \in \mathcal{S}(\mathbb{R}^n)$ and
     $$
     \begin{aligned}
     &u(x, t) = \int_{\mathbb{R}^n}\mathsf{F}f(\xi) \\
     &\quad \cdot e^{2\pi i\langle x, \xi \rangle - 2\pi^2it\lVert \xi \rVert^2}\,d\xi
     \end{aligned}
     $$
     then $u$ is smooth on $\mathbb{R}^{n+1}$, solves the Schrödinger equation with $V = 0$, and $u(x, 0) = f(x)$. For every $t$ we have $u(\cdot, t) \in \mathcal{S}(\mathbb{R}^n)$ and $U_0(t)Jf = Ju(\cdot, t)$.
   - (ii) If $s > \frac n2 + 2$ and $u_0 \in \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$, there is exactly one continuous function $u : \mathbb{R}^{n+1} \to \mathbb{C}$ with $U_0(t)u_0 = Ju(\cdot, t)$ for all $t$, and $u$ is a solution on $\mathbb{R}^{n+1}$ of the Schrödinger equation with $V = 0$.
3. (Uniqueness of weak solutions) Let $I$ be an interval containing $0$ and having at least two points, and let $F : I \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ be continuous. A continuous $u : I \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ satisfies
   $$
   \begin{aligned}
   &i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
   &\ = -\frac12\langle u(t), J\operatorname{lap}\varphi \rangle \\
   &\quad + \langle F(t), J\varphi \rangle
   \end{aligned}
   $$
   on $I$ for every $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$ exactly when for all $t \in I$
   $$
   \begin{aligned}
   u(t) &= U_0(t)u(0) \\
   &\quad - i\int_0^tU_0(t - s)F(s)\,ds .
   \end{aligned}
   $$
4. (Conserved quantities) Let $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$.
   - (i) If $m : \mathbb{R}^n \to \mathbb{C}$ is bounded and integrable on every box, then $m(\mathsf{D})U_0(t) = U_0(t)m(\mathsf{D})$ and $\langle m(\mathsf{D})U_0(t)u, U_0(t)u \rangle = \langle m(\mathsf{D})u, u \rangle$.
   - (ii) If $\mathsf{D}_ju$ exists, so does $\mathsf{D}_jU_0(t)u$, and $\mathsf{D}_jU_0(t)u = U_0(t)\mathsf{D}_ju$. Hence $\langle -i\mathsf{D}_jU_0(t)u, U_0(t)u \rangle$ and $\lVert \mathsf{D}_jU_0(t)u \rVert$ do not depend on $t$.
5. (No gain of smoothness) For $s \ge 0$ and $t \in \mathbb{R}$, we have $U_0(t)u \in \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$ exactly when $u \in \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$, and then $\lVert U_0(t)u \rVert_s = \lVert u \rVert_s$.
:::

## 직관

푸는 순서는 셋입니다. 첫째, 처음값을 $x$에 대하여 푸리에 변환합니다. 둘째, $-\frac12\operatorname{lap}$이 $2\pi^2\lVert \xi \rVert^2$을 곱하는 것으로 바뀌므로 $\xi$마다 상미분방정식 $i\widehat{u}\,' = 2\pi^2\lVert \xi \rVert^2\widehat{u}$을 풉니다. 해는 $\widehat{u}(\xi, t) = e^{-2\pi^2it\lVert \xi \rVert^2}\widehat{u}(\xi, 0)$입니다. 셋째, 거꾸로 변환합니다.

이 방법은 공간이 $\mathbb{R}^n$ 전체이고 계수가 상수이며 방정식이 선형일 때 씁니다. 외력이 있으면 (3)의 뒤아멜 공식까지 갑니다. 막히는 곳은 셋입니다. 퍼텐셜이 $x$에 따라 변하면 곱 $Vu$의 변환이 합성곱이 되어 $\xi$끼리 얽힙니다. 경계가 있으면 평면파가 경계조건을 만족하지 않습니다. 비선형 항이 있으면 역시 $\xi$끼리 얽힙니다. 또 답이 $\xi$의 식으로 나오므로, 해가 어디에 있는지를 알려면 역변환을 $x$의 식으로 적거나 어림해야 합니다.

열방정식에서는 둘째 단계의 인자가 $e^{-4\pi^2t\lVert \xi \rVert^2}$이어서 높은 주파수가 순식간에 사라졌습니다. [[heat-semigroup|열 반군]]이 해를 곧바로 매끄럽게 만들고 시간을 되돌릴 수 없는 것은 이 때문입니다. 여기서는 인자의 절댓값이 $1$입니다. 어느 주파수의 몫도 줄지 않으므로 거친 처음값은 영원히 거칠고, 그 대신 시간을 거꾸로 돌릴 수 있습니다.

## 증명

:::idea
푸리에 변환을 하면 $U_0(t)$는 절댓값이 $1$인 함수를 곱하는 것이다. 곱셈 작용소에 대하여 아는 것을 옮겨 온다. (2)의 (ii)에서는 $\mathbf{H}^s$의 원소의 값을 노름으로 누르는 매장을 시각마다 쓰고, (3)에서는 시험함수를 $C_c^\infty$에서 $\mathbf{H}^2$ 전체로 늘린다.
:::

:::hint
(3)에서 시험함수를 늘릴 때 도함수의 등식을 직접 다루지 말고, $0$에서 $t$까지 적분한 등식을 다루어라.
:::

:::proof
$g(\xi) = 2\pi^2\lVert \xi \rVert^2$으로 쓴다. 아래에서 $\mathsf{M}$의 성질은 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 것이다.

**1의 증명.** $\mathbf{F}$는 전사인 유니터리 사상이다([[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (1)). [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (6)의 (ii)와 (iv)에 의해 $U_0$은 유니터리 군이고, 그 생성작용소는 $\mathbf{F}u \in D(\mathsf{M}_g)$인 $u$에서 정의된 $\mathbf{F}^{-1}\mathsf{M}_g\mathbf{F}$이다. $1 + 4\pi^2\lVert \xi \rVert^2 = 1 + 2g$이므로 $\mathbf{F}u \in D(\mathsf{M}_g)$인 것은 정확히 $u \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$일 때이고, 그때 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간 𝐇^s(ℝⁿ)]]의 (2)에 의해 $\mathbf{F}(A_0u) = g\,\mathbf{F}u$이다.

**2의 (i)의 증명.** $\mathsf{F}f \in \mathcal{S}(\mathbb{R}^n)$이다([[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)). $a(\xi, t) = e^{-itg(\xi)}$은 $|\partial_t^ra| = g(\xi)^r$이므로, 자연수 $m$마다 어떤 상수 $C$로
$$
\begin{aligned}
&(1 + \lVert \xi \rVert)^{m-r}\,|\partial_t^ra(\xi, t)|\,|\mathsf{F}f(\xi)| \\
&\quad \le C(1 + \lVert \xi \rVert)^{2m}\,|\mathsf{F}f(\xi)|
\end{aligned}
$$
가 $0 \le r \le m$에서 성립하고 오른쪽은 절대적분가능하다. [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (6)의 (ii)에 의해 $u$는 $m$번 연속미분가능하고 적분 안에서 미분할 수 있다. $i\partial_t$와 $-\frac12\operatorname{lap}$은 모두 피적분함수에 $g(\xi)$를 곱하므로 방정식이 성립하고, $u(x, 0) = f(x)$는 반전 공식이다. $e^{-itg}$의 $\xi$에 대한 편도함수는 모두 다항식으로 눌리므로 $e^{-itg}\mathsf{F}f \in \mathcal{S}(\mathbb{R}^n)$이고([[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (2)의 (iii)), $u(\cdot, t)$는 그 역변환이므로 $\mathcal{S}(\mathbb{R}^n)$에 든다. 변환이 $e^{-itg}\mathsf{F}f$이므로 $\mathbf{F}Ju(\cdot, t) = \mathsf{M}_{\exp(-itg)}\mathbf{F}Jf$이고, 이것은 $Ju(\cdot, t) = U_0(t)Jf$라는 것이다.

**5의 증명.** $\varpi(\xi) = (1 + 4\pi^2\lVert \xi \rVert^2)^{1/2}$이라 하자. $e^{-itg}$과 $e^{itg}$은 절댓값이 $1$이므로, $\varpi^s\mathbf{F}u$가 $\mathbf{L}^2$에 있는 것과 $\varpi^se^{-itg}\mathbf{F}u$가 $\mathbf{L}^2$에 있는 것은 같고 뒤의 것은 $e^{-itg}(\varpi^s\mathbf{F}u)$이다. 노름이 같다.

**2의 (ii)의 증명.** $r > \frac n2$이고 $v \in \mathbf{H}^r(\mathbb{R}^n; \mathbb{C})$이면 $U_0(t)v \in \mathbf{H}^r(\mathbb{R}^n; \mathbb{C})$이므로, [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간 𝐇^s(ℝⁿ)]]의 (4)에 의해 $U_0(t)v = Jh(\cdot, t)$인 연속함수 $h(\cdot, t)$가 정확히 하나 있고, $r$와 $n$으로 정해지는 상수 $c$로 $|h(x, t)| \le c\lVert v \rVert_r$이다.

(가) $h$는 $(x, t)$의 연속함수이다. $|h(x, t) - h(x', t')| \le |h(x, t) - h(x, t')| + |h(x, t') - h(x', t')|$이고, 첫 항은 $c\lVert U_0(t)v - U_0(t')v \rVert_r$ 이하이다. $\varpi^r\mathbf{F}U_0(t)v = e^{-itg}(\varpi^r\mathbf{F}v)$이고 $\mathsf{M}_{\exp(-itg)}$이 유니터리 군이므로 이것은 $t$가 $t'$으로 갈 때 $0$으로 간다.

$h$를 $[v]$로 쓰자. $[u_0] = u$라 하면 이것이 진술의 $u$이고, 시각마다 하나로 정해지므로 하나뿐이다. $s > \frac n2 + 2$이므로 같은 (4)에 의해 $u(\cdot, t)$는 두 번 연속미분가능하고, 길이가 $2$ 이하인 번호 열 $\alpha$에서 $\partial_\alpha u(\cdot, t)$는 $\mathsf{D}_\alpha U_0(t)u_0$의 연속함수이다. 변환 쪽에서 곱셈의 순서를 바꾸면 $\mathsf{D}_\alpha U_0(t)u_0 = U_0(t)\mathsf{D}_\alpha u_0$이므로 $\partial_\alpha u = [\mathsf{D}_\alpha u_0]$이다. $\mathsf{D}_\alpha u_0 \in \mathbf{H}^{s-2}$이고 $s - 2 > \frac n2$이므로 (가)에 의해 $\partial_\alpha u$는 $(x, t)$에 대하여 연속이다.

시각에 대한 미분을 보자. $w = A_0u_0 \in \mathbf{H}^{s-2}$이고 $z = \varpi^{s-2}\mathbf{F}u_0$으로 두면 $gz$는 $\mathbf{L}^2$에 있다. 곱셈의 유니터리 군에 (1)과 같은 결과를 쓰면 $k$가 $0$으로 갈 때 $k^{-1}(e^{-i(t+k)g}z - e^{-itg}z)$는 $-ie^{-itg}gz$로 수렴한다. 곧
$$
\begin{aligned}
&\Bigl\lVert \frac{U_0(t + k)u_0 - U_0(t)u_0}{k} \\
&\qquad + iU_0(t)w \Bigr\rVert_{s-2} \to 0
\end{aligned}
$$
이다. 값은 이 노름의 상수배로 눌리므로 $\partial_tu = -i[w]$가 모든 점에서 성립하고, (가)에 의해 연속이다. $[w] = -\frac12\operatorname{lap} u$이므로 $i\partial_tu = -\frac12\operatorname{lap} u$이다.

**3의 증명.** 뒤아멜 공식으로 주어진 $u$는 (1)과 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (4)에 의해 모든 $v \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$에서 등식을 만족하고, $v = J\varphi$로 두면 $A_0J\varphi = -\frac12J\operatorname{lap}\varphi$이므로 주어진 등식을 얻는다.

거꾸로 $u$가 등식을 만족한다고 하자. $0$에서 $t$까지 적분하면 $v = J\varphi$일 때
$$
\begin{aligned}
&i\langle u(t), v \rangle - i\langle u(0), v \rangle \\
&\ = \int_0^t\bigl(\langle u(s), A_0v \rangle \\
&\qquad + \langle F(s), v \rangle\bigr)ds
\end{aligned} \quad (\ast)
$$
이다. $v \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$와 양수 $\varepsilon$이 주어지면, $J C_c^\infty(\mathbb{R}^n; \mathbb{C})$가 $\mathbf{H}^2$에서 조밀하므로([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간 𝐇^s(ℝⁿ)]]의 (1)) $\lVert v - J\varphi \rVert_2 < \varepsilon$인 $\varphi$가 있다. $\lVert y \rVert$와 $\lVert A_0y \rVert$는 $\lVert y \rVert_2$ 이하이고, $\lVert u(s) \rVert$와 $\lVert F(s) \rVert$는 $0$과 $t$ 사이에서 유계이므로, $(\ast)$의 두 쪽의 차는 $v$에서 $\varepsilon$의 상수배 이하이다. $\varepsilon$은 마음대로이므로 $(\ast)$는 모든 $v \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$에서 성립한다. 피적분함수가 연속이므로 $(\ast)$를 미분하면 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (4)의 가정이 되고, 결론은 뒤아멜 공식이다.

**4의 증명.** (i) 변환 쪽에서는 유계 함수를 곱하는 것의 순서를 바꾸는 것이다. $U_0(t)$가 내적을 지키므로 둘째 등식이 나온다.

(ii) $\mathsf{D}_ju$가 있다는 것은 $\xi_j\mathbf{F}u$가 $\mathbf{L}^2$에 있다는 것이고 $\mathbf{F}(\mathsf{D}_ju) = 2\pi i\xi_j\mathbf{F}u$이다([[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (3)). 유계 함수 $e^{-itg}$을 곱하는 것과 순서를 바꾼 뒤 $U_0(t)$가 내적과 노름을 지키는 것을 쓴다.
:::

## 예시와 반례

:::example[가우스 함수에서 출발한 해]
$n = 1$이고 $f(x) = e^{-\pi x^2}$이라 합시다. $z = 1 + 2\pi it$로 쓰고 $\log$를 쓰지 않도록 $z^{-1/2}$은 실수부가 양수인 제곱근으로 잡습니다.
$$
u(x, t) = z^{-1/2}e^{-\pi x^2/z}
$$
는 $u(x, 0) = f(x)$를 만족합니다. 미분하면
$$
\begin{aligned}
&-\frac12\partial_1\partial_1u \\
&\ = \Bigl(\frac{\pi}{z} - \frac{2\pi^2x^2}{z^2}\Bigr)u = i\partial_tu
\end{aligned}
$$
입니다. $t$가 유계인 동안 $u$와 그 미분은 $x$에 대하여 가우스 함수로 눌리므로, $Ju(\cdot, t)$는 연속이고 (3)의 등식을 만족합니다. 따라서 $U_0(t)Jf = Ju(\cdot, t)$입니다. $|u(0, t)| = (1 + 4\pi^2t^2)^{-1/4}$이므로 시각 $1$에 가운데의 높이는 $1$에서 약 $0.396$으로 내려갑니다. 높이가 내려가도 $\int|u|^2$은 그대로이므로 폭이 늘어납니다.
:::

:::example[주기적인 외력에 대한 응답]
$u(0) = 0$이고 $F(t) = e^{-i\mu t}w$라 합시다. $\mu \in \mathbb{R}$이고 $w \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$입니다. (3)의 공식을 변환하고 $\xi$마다 적분하면 $\mathbf{F}u(t)$는 $\mathbf{F}w$에 유계 함수
$$
-\frac{e^{-i\mu t} - e^{-2\pi^2it\lVert \xi \rVert^2}}{2\pi^2\lVert \xi \rVert^2 - \mu}
$$
를 곱한 것입니다. 분모가 $0$인 $\xi$에서는 극한값 $-ite^{-i\mu t}$으로 읽습니다. $\mu < 0$이면 분모가 $|\mu|$ 이상이므로 $\lVert u(t) \rVert \le 2\lVert w \rVert/|\mu|$로 유계입니다. $\mu > 0$이면 구면 $2\pi^2\lVert \xi \rVert^2 = \mu$ 가까이의 주파수가 시간에 비례해 커집니다. 외력의 진동수와 에너지가 같은 평면파가 공명하는 것입니다.
:::

:::counterexample[거친 처음값은 끝까지 거칠다]
$n = 1$이고 $f$가 $[0, 1]$에서 $1$, 그 밖에서 $0$이라 합시다. $|\mathsf{F}f(\xi)| = |\sin\pi\xi|/(\pi|\xi|)$이므로 $|\xi\mathsf{F}f(\xi)|^2$의 적분이 발산하고 $Jf \notin \mathbf{H}^1(\mathbb{R}; \mathbb{C})$입니다. (5)에 의해 $U_0(t)Jf$는 어느 시각에도 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$에 들지 않습니다. 같은 처음값에서 출발한 열방정식의 해는 $t > 0$이면 매끄럽습니다.
:::

:::counterexample[퍼텐셜이 있으면 평면파가 섞인다]
$n = 1$이고 $V(x) = 2\cos(2\pi x)$라 합시다. $V(x)e^{2\pi ix\xi} = e^{2\pi ix(\xi + 1)} + e^{2\pi ix(\xi - 1)}$이므로 주파수 $\xi$에서 출발하면 $\xi \pm 1$이 생깁니다. 변환한 방정식은 $\xi$마다 따로 풀리지 않고 $\widehat{u}(\xi)$와 $\widehat{u}(\xi \pm 1)$이 얽힌 무한히 많은 식이 됩니다. 이 항목의 둘째 단계가 여기서 막힙니다.
:::

## 확인 질문

:::check[처음값이 $\mathbf{H}^1$에 들지만 $\mathbf{H}^2$에 들지 않을 때 $U_0(t)u_0$은 방정식을 어떤 뜻으로 만족하는가?]
(3)의 약한 뜻으로 만족합니다. 시각에 대한 미분을 $\mathbf{L}^2$에서 잴 수 있는 것은 $u_0 \in \mathbf{H}^2$일 때뿐이고((1)), 점마다의 등식은 이 항목에서는 $s > \frac n2 + 2$일 때만 보장합니다.
:::

:::check[높은 주파수의 몫 $\lVert \mathbf{1}_{\lVert \xi \rVert > R}\mathbf{F}U_0(t)u \rVert$는 시간이 지나면 줄어드는가?]
줄지 않습니다. $\mathbf{F}U_0(t)u$는 $\mathbf{F}u$에 절댓값이 $1$인 함수를 곱한 것이므로 $\mathbf{1}_{\lVert \xi \rVert > R}$을 곱한 뒤의 노름도 언제나 같습니다. 운동량의 분포는 자유 입자에서 변하지 않습니다.
:::
