---
title: 유니터리 군과 생성작용소
title_en: Unitary Groups and Their Generators
aliases: [유니터리 군, 강연속 유니터리 군, 생성작용소, 뒤아멜 공식, one-parameter unitary group, strongly continuous unitary group, generator of a unitary group, Duhamel formula]
kind: theorem
field: functional-analysis
msc: ["47D06", "47B25"]
level: grad
summary: 복소 힐베르트 공간에서 시각마다 유니터리 사상을 주고 시각의 합을 합성으로 보내는 연속인 군과 그 생성작용소를 정한다. 생성작용소는 조밀하게 정의된 닫힌 대칭작용소이고, 외력이 있는 방정식의 약한 해는 뒤아멜 공식으로 주어지는 것 하나뿐이다. 유계 자기수반작용소, 곱셈 작용소, 정규직교 기저의 고윳값에서 생기는 군을 예로 든다.
requires: [hilbert-space, space-of-bounded-operators, bounded-linear-operator, self-adjoint-operator, unitary-and-normal-operators, integral-of-a-banach-valued-function, absolutely-convergent-series-in-a-normed-space, orthonormal-basis-of-a-hilbert-space, orthonormal-family, multiplication-by-unbounded-functions-in-l2, derivative-of-complex-exponential, matrices-and-linear-maps-over-a-field, interval, dense-subset]
proof: full
sources:
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "3.6.3절, 정의 139 와 정리 142, Remark 143 (a), pp. 82–84; 3.6.4절, 식 (91), p. 85"
    checked: original
    note: "출처는 강연속인 유니터리 군의 정의와 스톤 정리를 적고 증명은 다른 책에 맡긴다. 이 항목은 군에서 생성작용소로 가는 방향만 다루며, 생성작용소를 i(U(h)x − x)/h 의 극한으로 정하는 것은 출처의 정리 142 의 (b)와 같다. 정리 142 의 (c)와 식 (91)은 (1)의 (iii), Remark 143 의 (a)에서 유계인 경우는 (6)의 (i)에 해당한다. 번호 붙은 성질의 증명은 모두 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[8.1]–[8.3] 절, pp. 42–43; [8.5]–[8.6] 절, 식 (8.24)–(8.31), pp. 44–45"
    checked: original
    note: "출처는 시간 변화의 작용소에서 해밀토니언을 생성작용소로 얻고, 고유상태에 위상만 곱해진다는 것과 고유상태의 합의 시간 변화를 적는다. 정의역은 따지지 않는다. 예시 '두 상태 사이를 오가는 군'은 출처가 식 (8.29)에서 얻는, 두 자리를 오가는 입자와 같은 대상이다."
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "7절, 식 (7.8)과 그 앞의 등식 (p.62)"
    checked: original
    note: "닫힌 대칭 작용소 C 와 실수 κ 에 대하여 ‖(C+iκ)φ‖² = ‖Cφ‖² + κ²‖φ‖² 이라는 등식과, C ± iκ 가 전사인 것이 자기수반의 판정이라는 것을 쓴다. 등식은 κ = ±1 일 때 (3)의 첫 부분이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]]이고, 내적 $\langle x, y \rangle$는 $x$에 대하여 선형이다. $\mathscr{L}(H)$는 [[space-of-bounded-operators|유계 작용소의 공간]], $i_H$는 [[matrices-and-linear-maps-over-a-field|항등함수]], 유니터리 사상은 [[unitary-and-normal-operators|유니터리 사상과 정규작용소]]의 것이다. 연속인 $f : [a, b] \to H$의 적분은 [[integral-of-a-banach-valued-function|바나흐 공간 값 함수의 적분]]의 것이고, $b < a$이면 $\int_a^b f = -\int_b^a f$로 정한다.

**벡터값 함수의 미분.** $I$가 점을 둘 이상 갖는 [[interval|구간]]이고 $u : I \to H$라 하자. $t \in I$이고 $I$의 점 $s \ne t$가 $t$로 갈 때 $(s - t)^{-1}(u(s) - u(t))$가 $H$에서 수렴하면 그 극한을 $u'(t)$로 쓴다. $I$의 모든 점에서 $u'$이 있고 $u' : I \to H$가 연속이면 $u$를 C¹이라 한다.

**유니터리 군.** 함수 $U : \mathbb{R} \to \mathscr{L}(H)$가 $H$의 **유니터리 군**(unitary group)이라는 것은 정확히 다음 셋이 성립할 때이다.

- (가) 모든 $t \in \mathbb{R}$에서 $U(t)$는 유니터리 사상이다.
- (나) $U(0) = i_H$이고 모든 $t, s \in \mathbb{R}$에서 $U(t + s) = U(t)U(s)$이다.
- (다) 모든 $x \in H$에서 $t$에서의 값이 $U(t)x$인 함수 $\mathbb{R} \to H$는 연속이다.

(나)에 의해 $U(t)$는 전단사이고 $U(t)^{-1} = U(-t)$이다.

**생성작용소.** $U$가 $H$의 유니터리 군이라 하자. $h \ne 0$이 $0$으로 갈 때 $\dfrac{i}{h}(U(h)x - x)$가 $H$에서 수렴하는 $x \in H$ 전체의 집합을 $D(A)$로 쓰고, 그 극한을 $Ax$로 쓴다. $D(A)$는 $H$의 부분공간이고 $A : D(A) \to H$는 선형이다. $A$를 $U$의 **생성작용소**(generator)라 하고 $D(A)$를 그 **정의역**이라 한다.

$U$가 $H$의 유니터리 군이고 $A$가 그 생성작용소일 때 다음이 성립한다.

1. (정의역과 미분)
   - (i) $x$가 $x_0$으로, $t$가 $t_0$으로 가면 $U(t)x$는 $U(t_0)x_0$으로 간다.
   - (ii) $y \in H$이고 $a \in \mathbb{R}$이면 $\int_0^a U(s)y\,ds \in D(A)$이고 $A\int_0^a U(s)y\,ds = i(U(a)y - y)$이다. $D(A)$는 $H$에서 [[dense-subset|조밀]]하다.
   - (iii) $x \in D(A)$이고 $t \in \mathbb{R}$이면 $U(t)x \in D(A)$이고 $AU(t)x = U(t)Ax$이다. $u(t) = U(t)x$는 C¹이고 $iu'(t) = Au(t)$이다.
2. (대칭과 닫힘)
   - (i) 모든 $x, y \in D(A)$에서 $\langle Ax, y \rangle = \langle x, Ay \rangle$이다.
   - (ii) $A$는 닫혀 있다. 곧 $x_m \in D(A)$이고 $(x_m)$이 $x$로, $(Ax_m)$이 $y$로 수렴하면 $x \in D(A)$이고 $Ax = y$이다.
   - (iii) $x \in H$, $\lambda \in \mathbb{C}$에 대하여, $x \in D(A)$이고 $Ax = \lambda x$인 것은 정확히 모든 $t \in \mathbb{R}$에서 $U(t)x = e^{-i\lambda t}x$일 때이다. 그런 $x \ne 0_H$이 있으면 $\lambda$는 실수이고, 서로 다른 $\lambda$에 속하는 그런 벡터는 직교한다.
3. (전사) $x \in D(A)$이면 $\lVert Ax + ix \rVert^2 = \lVert Ax - ix \rVert^2 = \lVert Ax \rVert^2 + \lVert x \rVert^2$이고, $x$를 $Ax + ix$로 보내는 사상과 $Ax - ix$로 보내는 사상은 저마다 $D(A)$에서 $H$로 가는 전단사이다.
4. (**약한 해의 유일성**) $I$가 $0$을 원소로 갖고 점을 둘 이상 갖는 구간이고 $f : I \to H$가 연속이라 하자. $u : I \to H$가 연속이고, 모든 $v \in D(A)$에 대하여 $\langle u(t), v \rangle$가 $I$에서 미분가능하며
   $$
   \begin{aligned}
   &i\frac{d}{dt}\langle u(t), v \rangle \\
   &\quad = \langle u(t), Av \rangle + \langle f(t), v \rangle
   \end{aligned}
   $$
   이면, 모든 $t \in I$에서
   $$
   \begin{aligned}
   u(t) &= U(t)u(0) \\
   &\quad - i\int_0^t U(t - s)f(s)\,ds
   \end{aligned}
   $$
   이다. 이 식을 **뒤아멜 공식**(Duhamel formula)이라 한다. 거꾸로 $x \in H$가 무엇이든 $u(0)$을 $x$로 바꾼 오른쪽은 $I$에서 연속이고 위의 등식을 만족하며 $0$에서의 값이 $x$이다. 이 $u$에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert \\
   &\ \le \lVert u(0) \rVert + \Bigl|\int_0^t \lVert f(s) \rVert\,ds\Bigr|
   \end{aligned}
   $$
   이다. 특히 생성작용소가 같은 두 유니터리 군은 같다.
5. (**미분가능한 해**) (4)의 $I$, $f$에서 $x \in D(A)$이고 다음 가운데 하나가 성립한다고 하자.
   - (i) $f$는 C¹이다.
   - (ii) 모든 $t \in I$에서 $f(t) \in D(A)$이고 $t$에서의 값이 $Af(t)$인 함수 $I \to H$는 연속이다.

   그러면 $u(0) = x$인 (4)의 $u$는 C¹이고, 모든 $t \in I$에서 $u(t) \in D(A)$이며 $iu'(t) = Au(t) + f(t)$이다.
6. (예)
   - (i) $B \in \mathscr{L}(H)$가 [[self-adjoint-operator|자기수반]]이면 $U(t) = \sum_{m=0}^{\infty} \frac{1}{m!}(-itB)^m$은 유니터리 군이고 그 생성작용소는 $B$이며 정의역은 $H$이다.
   - (ii) $\Omega \subseteq \mathbb{R}^n$이 열린집합이고 $g : \Omega \to \mathbb{R}$가 상자마다 적분가능하면, $\mathbf{L}^2(\Omega; \mathbb{C})$에서 $U(t) = \mathsf{M}_{\exp(-itg)}$는 유니터리 군이고 그 생성작용소는 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 $\mathsf{M}_g$이며 정의역은 $D(\mathsf{M}_g)$이다.
   - (iii) $E$가 $H$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이고 $\lambda : E \to \mathbb{R}$가 함수이면
     $$
     U(t)x = \sum_{e \in E} e^{-i\lambda(e)t}\langle x, e \rangle e
     $$
     는 유니터리 군이다. 그 생성작용소의 정의역은 $\lambda(e)\langle x, e \rangle$를 $e$에서의 값으로 하는 함수가 $\ell^2(E)$에 드는 $x$ 전체이고, 그런 $x$에서 $Ax = \sum_{e \in E}\lambda(e)\langle x, e \rangle e$이다.
   - (iv) $H'$이 복소 힐베르트 공간이고 $W : H \to H'$이 전사인 유니터리 사상이면 $WU(t)W^{-1}$은 $H'$의 유니터리 군이다. 그 생성작용소의 정의역은 $\{Wx : x \in D(A)\}$이고, 생성작용소는 $Wx$를 $WAx$로 보낸다.
:::

:::english
Let $H$ be a Hilbert space over $\mathbb{C}$, with inner product $\langle x, y \rangle$ linear in $x$. The space $\mathscr{L}(H)$ of bounded operators, the identity map $i_H$ and unitary maps are those of their entries. The integral of a continuous $f : [a, b] \to H$ is the one of the entry on integrals of Banach-valued functions, and $\int_a^b f = -\int_b^a f$ if $b < a$.

**Derivatives of vector-valued functions.** Let $I$ be an interval with at least two points and $u : I \to H$. If $t \in I$ and $(s - t)^{-1}(u(s) - u(t))$ converges in $H$ as $s \in I$, $s \ne t$, tends to $t$, the limit is written $u'(t)$. If $u'$ exists at every point of $I$ and $u' : I \to H$ is continuous, $u$ is called C¹.

**Unitary groups.** A function $U : \mathbb{R} \to \mathscr{L}(H)$ is a **unitary group** on $H$ exactly when the following three conditions hold.

- (a) $U(t)$ is a unitary map for every $t \in \mathbb{R}$.
- (b) $U(0) = i_H$ and $U(t + s) = U(t)U(s)$ for all $t, s \in \mathbb{R}$.
- (c) For every $x \in H$ the function $\mathbb{R} \to H$ with value $U(t)x$ at $t$ is continuous.

By (b), $U(t)$ is bijective and $U(t)^{-1} = U(-t)$.

**Generators.** Let $U$ be a unitary group on $H$. Let $D(A)$ be the set of all $x \in H$ for which $\dfrac{i}{h}(U(h)x - x)$ converges in $H$ as $h \ne 0$ tends to $0$, and let $Ax$ be the limit. Then $D(A)$ is a subspace of $H$ and $A : D(A) \to H$ is linear. We call $A$ the **generator** of $U$ and $D(A)$ its **domain**.

Let $U$ be a unitary group on $H$ with generator $A$. Then the following hold.

1. (Domain and differentiation)
   - (i) If $x$ tends to $x_0$ and $t$ tends to $t_0$, then $U(t)x$ tends to $U(t_0)x_0$.
   - (ii) If $y \in H$ and $a \in \mathbb{R}$, then $\int_0^a U(s)y\,ds \in D(A)$ and $A\int_0^a U(s)y\,ds = i(U(a)y - y)$. The subspace $D(A)$ is dense in $H$.
   - (iii) If $x \in D(A)$ and $t \in \mathbb{R}$, then $U(t)x \in D(A)$ and $AU(t)x = U(t)Ax$. The function $u(t) = U(t)x$ is C¹ and $iu'(t) = Au(t)$.
2. (Symmetry and closedness)
   - (i) $\langle Ax, y \rangle = \langle x, Ay \rangle$ for all $x, y \in D(A)$.
   - (ii) $A$ is closed: if $x_m \in D(A)$, $(x_m)$ converges to $x$ and $(Ax_m)$ converges to $y$, then $x \in D(A)$ and $Ax = y$.
   - (iii) For $x \in H$ and $\lambda \in \mathbb{C}$, we have $x \in D(A)$ and $Ax = \lambda x$ exactly when $U(t)x = e^{-i\lambda t}x$ for all $t \in \mathbb{R}$. If such an $x \ne 0_H$ exists, $\lambda$ is real, and such vectors belonging to different $\lambda$ are orthogonal.
3. (Surjectivity) If $x \in D(A)$, then $\lVert Ax + ix \rVert^2 = \lVert Ax - ix \rVert^2 = \lVert Ax \rVert^2 + \lVert x \rVert^2$, and the maps sending $x$ to $Ax + ix$ and to $Ax - ix$ are bijections from $D(A)$ onto $H$.
4. (**Uniqueness of weak solutions**) Let $I$ be an interval containing $0$ and having at least two points, and let $f : I \to H$ be continuous. Suppose $u : I \to H$ is continuous and, for every $v \in D(A)$, $\langle u(t), v \rangle$ is differentiable on $I$ with
   $$
   \begin{aligned}
   &i\frac{d}{dt}\langle u(t), v \rangle \\
   &\quad = \langle u(t), Av \rangle + \langle f(t), v \rangle .
   \end{aligned}
   $$
   Then for all $t \in I$
   $$
   \begin{aligned}
   u(t) &= U(t)u(0) \\
   &\quad - i\int_0^t U(t - s)f(s)\,ds .
   \end{aligned}
   $$
   This is called the **Duhamel formula**. Conversely, for any $x \in H$ the right-hand side with $u(0)$ replaced by $x$ is continuous on $I$, satisfies the equation above and has the value $x$ at $0$. For this $u$
   $$
   \begin{aligned}
   &\lVert u(t) \rVert \\
   &\ \le \lVert u(0) \rVert + \Bigl|\int_0^t \lVert f(s) \rVert\,ds\Bigr|.
   \end{aligned}
   $$
   In particular, two unitary groups with the same generator are equal.
5. (**Differentiable solutions**) For $I$ and $f$ as in (4), let $x \in D(A)$ and suppose that one of the following holds.
   - (i) $f$ is C¹.
   - (ii) $f(t) \in D(A)$ for all $t \in I$, and the function $I \to H$ with value $Af(t)$ at $t$ is continuous.

   Then the $u$ of (4) with $u(0) = x$ is C¹, and for all $t \in I$ we have $u(t) \in D(A)$ and $iu'(t) = Au(t) + f(t)$.
6. (Examples)
   - (i) If $B \in \mathscr{L}(H)$ is self-adjoint, then $U(t) = \sum_{m=0}^{\infty} \frac{1}{m!}(-itB)^m$ is a unitary group, its generator is $B$ and the domain is $H$.
   - (ii) If $\Omega \subseteq \mathbb{R}^n$ is open and $g : \Omega \to \mathbb{R}$ is integrable on every box, then $U(t) = \mathsf{M}_{\exp(-itg)}$ is a unitary group on $\mathbf{L}^2(\Omega; \mathbb{C})$, its generator is the operator $\mathsf{M}_g$ of the entry on multiplication by unbounded functions in $\mathbf{L}^2$, and the domain is $D(\mathsf{M}_g)$.
   - (iii) If $E$ is an orthonormal basis of $H$ and $\lambda : E \to \mathbb{R}$ is a function, then
     $$
     U(t)x = \sum_{e \in E} e^{-i\lambda(e)t}\langle x, e \rangle e
     $$
     is a unitary group. The domain of its generator is the set of all $x$ for which the function with value $\lambda(e)\langle x, e \rangle$ at $e$ belongs to $\ell^2(E)$, and for such $x$ we have $Ax = \sum_{e \in E}\lambda(e)\langle x, e \rangle e$.
   - (iv) If $H'$ is a complex Hilbert space and $W : H \to H'$ is a surjective unitary map, then $WU(t)W^{-1}$ is a unitary group on $H'$. The domain of its generator is $\{Wx : x \in D(A)\}$, and the generator sends $Wx$ to $WAx$.
:::

## 직관

행렬 $B$가 에르미트 행렬이면 연립방정식 $iu' = Bu$의 해는 $e^{-itB}u(0)$이고 길이가 변하지 않습니다. 슈뢰딩거 방정식은 행렬의 자리에 미분 연산자가 온 것입니다. 그런데 미분 연산자는 모든 벡터에 적용할 수 있는 것이 아니고 유계도 아니어서, 지수함수의 급수를 쓸 수 없습니다. 그래서 거꾸로 시간이 흐르는 규칙 $U(t)$를 먼저 놓고, 시각 $0$에서의 속도로 $A$를 정합니다. $U(t)$를 $e^{-itA}$라고 읽으면 번호 붙은 성질의 모양이 기억하기 쉽습니다.

$U(t)$는 모든 벡터에 적용되지만 그 벡터의 속도는 $D(A)$에서만 잴 수 있습니다. $D(A)$ 밖의 벡터도 시간에 따라 연속으로 움직이고 길이를 지키지만, 방정식 $iu' = Au$는 글자 그대로의 뜻을 잃습니다. 이때 쓰는 것이 (4)의 약한 꼴입니다. 미분을 시험 벡터 $v$ 쪽으로 옮겨 놓으면 모든 처음값에서 방정식이 뜻을 갖고, 해는 하나뿐입니다.

뒤아멜 공식은 외력을 잘게 나누어 읽으면 됩니다. 시각 $s$에 짧은 시간 $ds$ 동안 가한 외력은 벡터를 $-if(s)\,ds$만큼 바꾸고, 그 변화가 남은 시간 $t - s$ 동안 $U(t - s)$로 흘러갑니다. 이것을 모두 더한 것이 적분입니다.

## 증명

:::idea
평균 $\int_0^a U(s)y\,ds$는 언제나 $D(A)$에 든다. 군을 $h$만큼 밀면 적분 구간의 양 끝만 바뀌기 때문이다. 조밀함과 (3)과 (5)가 모두 여기서 나온다. (4)는 $v$를 시각 $s$까지 거꾸로 흘린 $U(s - t)v$와 $u(s)$의 내적을 $s$로 미분하면 $A$가 든 두 항이 지워진다는 것이다.
:::

:::hint
$U(h)\int_0^a U(s)y\,ds$를 적분 하나로 쓰고, $\int_0^a U(s)y\,ds$와의 차를 짧은 구간의 적분 두 개로 적어 보라.
:::

:::hint
(3)에서는 $iu' = Au$의 해를 $e^{-s}$으로 무게를 주어 $0$부터 끝없이 적분한 벡터를 생각하라. 그것에 $A$를 적용하면 무엇이 되는가?
:::

:::proof
적분에 대한 성질은 모두 [[integral-of-a-banach-valued-function|바나흐 공간 값 함수의 적분]]의 것이다. 끝점의 순서가 뒤집힌 적분에서도 부호만 바꾸면 그 항목의 (2), (3)이 그대로 성립한다. 특히 $I$가 $0$을 원소로 갖는 구간이고 $f : I \to H$가 연속이면 $\int_0^t f$는 $I$에서 C¹이고 도함수는 $f$이다((3)의 (i)). 또 $G : I \to H$가 C¹이면 $\int_0^t G' = G(t) - G(0)$이고((3)의 (ii)), 도함수가 $0_H$이면 $G$는 상수이다. 유니터리 사상은 노름을 지킨다.

$D(A)$가 부분공간이고 $A$가 선형인 것은 극한의 성질에서 나온다.

**1의 증명.** (i) $\lVert U(t)x - U(t_0)x_0 \rVert \le \lVert U(t)(x - x_0) \rVert + \lVert U(t)x_0 - U(t_0)x_0 \rVert$이고 첫 항은 $\lVert x - x_0 \rVert$이다. 둘째 항은 (다)에 의해 $0$으로 간다.

(ii) $z = \int_0^a U(s)y\,ds$라 하자. $b \in \mathbb{R}$의 함수 $\int_0^b U(s + h)y\,ds$와 $\int_h^{b + h} U(s)y\,ds$는 $b = 0$에서 모두 $0_H$이고 도함수가 모두 $U(b + h)y$이므로 같다. $U(h)$를 적분 안으로 넣으면((2)의 (iii))
$$
\begin{aligned}
&U(h)z - z \\
&\ = \int_h^{a + h} U(s)y\,ds - \int_0^a U(s)y\,ds \\
&\ = \int_a^{a + h} U(s)y\,ds - \int_0^h U(s)y\,ds
\end{aligned}
$$
이다. $h$로 나누고 $h$를 $0$으로 보내면 오른쪽은 $U(a)y - y$로 간다. 따라서 $z \in D(A)$이고 $Az = i(U(a)y - y)$이다. 자연수 $m$에서 $m\int_0^{1/m}U(s)y\,ds$는 $D(A)$의 원소이고 $m$이 커지면 $y$로 수렴하므로 $D(A)$는 조밀하다.

(iii) $x \in D(A)$이면
$$
\begin{aligned}
&\frac{i}{h}(U(h)U(t)x - U(t)x) \\
&\quad = U(t)\,\frac{i}{h}(U(h)x - x)
\end{aligned}
$$
이고 오른쪽은 $U(t)Ax$로 수렴한다. 따라서 $U(t)x \in D(A)$이고 $AU(t)x = U(t)Ax$이다. 왼쪽은 $i(u(t + h) - u(t))/h$이므로 $iu'(t) = U(t)Ax$이고, 이것은 (다)에 의해 $t$에 대하여 연속이다.

**2의 증명.** (i) $U(h)$가 내적을 지키고 $U(h)^{-1} = U(-h)$이므로 $\langle U(h)x, y \rangle = \langle x, U(-h)y \rangle$이다. 내적이 둘째 자리에서 켤레선형이므로
$$
\begin{aligned}
&\Bigl\langle \frac{i}{h}(U(h)x - x), y \Bigr\rangle \\
&\quad = \Bigl\langle x, \frac{i}{-h}(U(-h)y - y) \Bigr\rangle
\end{aligned}
$$
이고, $h$를 $0$으로 보내면 내적의 연속성([[hilbert-space|힐베르트 공간]]의 (5))에서 등식을 얻는다.

(ii) (1)의 (iii)을 적분하면 $w \in D(A)$마다 $U(h)w - w = -i\int_0^h U(s)Aw\,ds$이다. $w = x_m$으로 두자. 적분의 차의 노름은 $|h|\,\lVert Ax_m - y \rVert$ 이하이므로 $m$을 보내면 $U(h)x - x = -i\int_0^h U(s)y\,ds$이다. $i/h$를 곱하고 $h$를 $0$으로 보내면 오른쪽은 $y$로 수렴한다.

(iii) $x \in D(A)$, $Ax = \lambda x$이고 $w(t) = e^{i\lambda t}U(t)x$라 하자. $e^{i\lambda t}$의 도함수는 $i\lambda e^{i\lambda t}$이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]])
$$
w'(t) = i\lambda w(t) - ie^{i\lambda t}U(t)Ax = 0_H
$$
이고 $w(t) = w(0) = x$이다. 거꾸로 모든 $t$에서 $U(t)x = e^{-i\lambda t}x$이면 $\frac{i}{h}(e^{-i\lambda h} - 1)x$는 $\lambda x$로 수렴하므로 $x \in D(A)$이고 $Ax = \lambda x$이다. 이런 $x$, $y$가 $Ax = \lambda x$, $Ay = \mu y$를 만족하면 (i)에 의해 $\lambda\langle x, y \rangle = \overline{\mu}\langle x, y \rangle$이다. $y = x \ne 0_H$이면 $\lambda = \overline{\lambda}$이므로 $\lambda$는 실수이다. $\mu$도 같은 까닭으로 실수이므로($y = 0_H$이면 직교는 분명하다) $\lambda \ne \mu$이면 $\langle x, y \rangle = 0$이다.

**3의 증명.** (2)의 (i)에서 $\langle Ax, x \rangle$는 실수이다. $\langle Ax, \pm ix \rangle = \mp i\langle Ax, x \rangle$의 실수부는 $0$이므로 노름의 제곱을 전개하면 첫 등식을 얻고, 두 사상은 단사이다.

$y \in H$이고 $x_m = \int_0^m e^{-s}U(s)y\,ds$라 하자. $k < m$이면 $\lVert x_m - x_k \rVert \le \int_k^m e^{-s}\lVert y \rVert\,ds \le e^{-k}\lVert y \rVert$이므로 $(x_m)$은 코시 수열이고 어떤 $x$로 수렴한다. (1)의 (ii)에서처럼 적분 변수를 옮기면
$$
\begin{aligned}
&U(h)x_m = \int_0^m e^{-s}U(s + h)y\,ds \\
&\ = e^h\int_h^{m + h} e^{-s}U(s)y\,ds
\end{aligned}
$$
이다. $\lVert \int_m^{m + h} e^{-s}U(s)y\,ds \rVert \le |h|e^{|h| - m}\lVert y \rVert$이므로 $m$을 보내면
$$
U(h)x = e^h\Bigl(x - \int_0^h e^{-s}U(s)y\,ds\Bigr)
$$
이다. 따라서
$$
\begin{aligned}
&\frac{i}{h}(U(h)x - x) \\
&\ = \frac{i(e^h - 1)}{h}x \\
&\quad - \frac{ie^h}{h}\int_0^h e^{-s}U(s)y\,ds
\end{aligned}
$$
는 $ix - iy$로 수렴한다. 곧 $x \in D(A)$이고 $Ax - ix = -iy$이다. $z \in H$가 주어지면 $y = iz$로 두어 $Ax - ix = z$를 얻는다.

$V(t) = U(-t)$도 유니터리 군이고 그 생성작용소는 정의역이 $D(A)$인 $-A$이다. 방금 보인 것을 $V$에 쓰면 $z \in H$마다 $-Ax - ix = -z$인 $x \in D(A)$가 있고, 이것은 $Ax + ix = z$이다.

**4의 증명.** $t \in I$와 $v \in D(A)$를 고정하고 $w(s) = U(s - t)v$, $\varphi(s) = \langle u(s), w(s) \rangle$라 하자. (1)의 (iii)에서 $w(s) \in D(A)$이고 $w$는 C¹이며 $w'(s) = -iAw(s)$이다.
$$
\begin{aligned}
&\frac{\varphi(s + h) - \varphi(s)}{h} \\
&\ = \Bigl\langle u(s + h), \frac{w(s + h) - w(s)}{h} \Bigr\rangle \\
&\quad + \frac{\langle u(s + h) - u(s), w(s) \rangle}{h}
\end{aligned}
$$
에서 $h$를 $0$으로 보내자. $u$가 연속이므로 첫 항은 $\langle u(s), -iAw(s) \rangle = i\langle u(s), Aw(s) \rangle$로 간다. 둘째 항은 가정을 $v$ 대신 $w(s)$에 쓰면 $-i\langle u(s), Aw(s) \rangle - i\langle f(s), w(s) \rangle$로 간다. 따라서 $\varphi'(s) = -i\langle f(s), U(s - t)v \rangle$이고, 이것은 $s$에 대하여 연속이다. $0$에서 $t$까지 적분하고 $\langle x, U(-r)v \rangle = \langle U(r)x, v \rangle$를 쓰면
$$
\begin{aligned}
&\langle u(t) - U(t)u(0), v \rangle \\
&\quad = -i\int_0^t \langle U(t - s)f(s), v \rangle\,ds \\
&\quad = \Bigl\langle -i\int_0^t U(t - s)f(s)\,ds, v \Bigr\rangle
\end{aligned}
$$
이다. 피적분함수는 (1)의 (i)에 의해 연속이다. $D(A)$가 조밀하므로 뒤아멜 공식을 얻는다. 노름의 어림은 적분의 (2)의 (ii)에서 나온다.

거꾸로 $x \in H$이고 $K(t) = \int_0^t U(-s)f(s)\,ds$라 하자. $K$는 C¹이고 $K'(t) = U(-t)f(t)$이다. 오른쪽은
$$
u(t) = U(t)(x - iK(t))
$$
이므로 (1)의 (i)에 의해 연속이고 $u(0) = x$이다. $v \in D(A)$이면 $\langle u(t), v \rangle = \langle x - iK(t), U(-t)v \rangle$이고, $U(-t)v$의 도함수는 $iU(-t)Av$이다. 위와 같이 두 항으로 나누어 미분하면
$$
\begin{aligned}
&\frac{d}{dt}\langle u(t), v \rangle \\
&\ = \langle -iU(-t)f(t), U(-t)v \rangle \\
&\quad + \langle x - iK(t), iU(-t)Av \rangle \\
&\ = -i\langle f(t), v \rangle - i\langle u(t), Av \rangle
\end{aligned}
$$
이다. $i$를 곱하면 (4)의 등식이다.

두 유니터리 군 $U$, $V$의 생성작용소가 모두 $A$이면 $x \in H$마다 $V(t)x$는 방금 보인 것에 의해 $f = 0$인 (4)의 등식을 만족하므로, 유일성에서 $V(t)x = U(t)x$이다.

**5의 증명.** $K$는 위의 것이다. 먼저 다음을 보인다.

(가) 모든 $t \in I$에서 $K(t) \in D(A)$이고 $AK : I \to H$가 연속이면 결론이 성립한다. $G(t) = U(t)K(t)$라 하자. (1)의 (iii)에 의해 $G(t) \in D(A)$이고 $AG(t) = U(t)AK(t)$는 (1)의 (i)에 의해 연속이다.
$$
\begin{aligned}
&\frac{G(t + h) - G(t)}{h} \\
&\ = U(t + h)\frac{K(t + h) - K(t)}{h} \\
&\quad + \frac{U(t + h) - U(t)}{h}K(t)
\end{aligned}
$$
는 $U(t)U(-t)f(t) - iAU(t)K(t) = f(t) - iAG(t)$로 수렴하므로 $G$는 C¹이다. $u(t) = U(t)x - iG(t)$이므로 $u(t) \in D(A)$이고
$$
\begin{aligned}
iu'(t) &= AU(t)x + f(t) - iAG(t) \\
&= Au(t) + f(t)
\end{aligned}
$$
이다.

(나) 연속함수 $p : I \to H$의 값이 $D(A)$에 들고 $Ap$가 연속이면 $\int_0^t p \in D(A)$이고 $A\int_0^t p = \int_0^t Ap$이다. $t \ne 0$일 때 구간을 $m$등분한 리만 합을 $R_m$이라 하면 $R_m \in D(A)$이고 $AR_m$은 $Ap$의 리만 합이다. $(R_m)$과 $(AR_m)$이 두 적분으로 수렴하므로 (2)의 (ii)에서 결론이 나온다.

(ii)를 가정하자. $p(s) = U(-s)f(s)$의 값은 $D(A)$에 들고 $Ap(s) = U(-s)Af(s)$는 연속이다. (나)에 의해 $K(t) \in D(A)$이고 $AK(t) = \int_0^t U(-s)Af(s)\,ds$는 연속이므로 (가)를 쓴다.

(i)을 가정하자. $S(t)y = \int_0^t U(-s)y\,ds$라 하자. $r$의 함수로 미분해 비교하면 $S(t)y = -\int_0^{-t}U(s)y\,ds$이므로, (1)의 (ii)에 의해 $S(t)y \in D(A)$이고 $AS(t)y = i(y - U(-t)y)$이다. 또 $\lVert S(t)y \rVert \le |t|\,\lVert y \rVert$이고 $S(t)y$는 $t$에 대하여 C¹이며 도함수는 $U(-t)y$이다. 따라서 $S(s)f(s)$의 차분몫
$$
\begin{aligned}
&S(s + h)\frac{f(s + h) - f(s)}{h} \\
&\quad + \frac{S(s + h)f(s) - S(s)f(s)}{h}
\end{aligned}
$$
은 $S(s)f'(s) + U(-s)f(s)$로 수렴하고, 이것은 $s$에 대하여 연속이다. 적분하면
$$
K(t) = S(t)f(t) - \int_0^t S(s)f'(s)\,ds
$$
이다. $S(s)f'(s)$의 값은 $D(A)$에 들고 $AS(s)f'(s) = i(f'(s) - U(-s)f'(s))$는 연속이므로, (나)에 의해 $K(t) \in D(A)$이고
$$
\begin{aligned}
&AK(t) = i(f(t) - U(-t)f(t)) \\
&\ - i\int_0^t (f'(s) - U(-s)f'(s))\,ds
\end{aligned}
$$
는 연속이다. (가)에서 결론이 나온다.

**6의 증명.** (i) $c = \lVert B \rVert_{\mathrm{op}}$라 하자. $|t| \le T$이면 급수의 $m$번째 항의 작용소 노름은 $(Tc)^m/m!$ 이하이므로 급수는 [[absolutely-convergent-series-in-a-normed-space|노름공간의 절대수렴하는 급수]]의 (3)과 (1)에 의해 $\mathscr{L}(H)$에서 수렴하고, 그 항목의 (2)에 의해 부분합 $U_k(t)$는 $[-T, T]$에서 고르게 $U(t)$로 수렴한다. $\int_0^t (-is)^m ds = (-i)^mt^{m+1}/(m+1)$이므로
$$
U_{k+1}(t) = i_H - i\int_0^t BU_k(s)\,ds
$$
이고, $k$를 보내면 $U(t) = i_H - i\int_0^t BU(s)\,ds$이다. 따라서 $x \in H$마다 $U(t)x$는 C¹이고 도함수는 $-iBU(t)x$이다. 부분합이 $B$와 교환되므로 $BU(t) = U(t)B$이다. $\langle U(t)x, U(t)y \rangle$의 도함수는
$$
\begin{aligned}
&-i\langle BU(t)x, U(t)y \rangle \\
&\quad + i\langle U(t)x, BU(t)y \rangle = 0
\end{aligned}
$$
이므로 $U(t)$는 내적을 지킨다. $r \in \mathbb{R}$을 고정하면 $s$의 함수 $U(r - s)U(s)x$의 도함수는 $iBU(r - s)U(s)x - iU(r - s)BU(s)x = 0_H$이므로 $U(r - s)U(s)x = U(r)x$이다. $r = t + s$로 두면 (나)이다. $t = 0$에서의 도함수가 모든 $x \in H$에서 $-iBx$이므로 생성작용소는 $B$이고 정의역은 $H$이다.

(ii) [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (6)이다. 그 항목에 의해 $(U(h)u - u)/h$가 수렴하는 것은 정확히 $u \in D(\mathsf{M}_g)$일 때이고 극한은 $-igu$이므로, $i$를 곱하면 $gu$이다.

(iii) $c_x(e) = \langle x, e \rangle$라 하자. $|e^{-i\lambda(e)t}c_x(e)| = |c_x(e)|$이므로 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (3)에 의해 $U(t)x$는 잘 정해지고 그 $e$-계수는 $e^{-i\lambda(e)t}c_x(e)$이다. $U(t)$는 선형이고, 그 항목의 (2)에 의해 내적을 지키며, 계수를 비교하면 (나)가 나온다. 연속성과 정의역을 함께 보자. $q : \mathbb{R} \times \mathbb{R} \to \mathbb{C}$이고 $\lim_{h \to 0} q(h, \lambda) = 0$이며 $|q(h, \lambda)| \le M(\lambda)$이고 $\sum_e M(\lambda(e))^2|c_x(e)|^2 < \infty$이면
$$
\sum_{e \in E}|q(h, \lambda(e))|^2|c_x(e)|^2
$$
은 $h$가 $0$으로 갈 때 $0$으로 간다. $\varepsilon > 0$에 대하여 유한집합 $F \subseteq E$를 그 밖에서의 $M(\lambda(e))^2|c_x(e)|^2$의 합이 $\varepsilon$보다 작게 잡으면, $F$ 위의 합은 항이 유한개이므로 $0$으로 가기 때문이다. $q(h, \lambda) = e^{-i\lambda h} - 1$, $M = 2$로 쓰면 $\lVert U(h)x - x \rVert$는 $0$으로 가고, $U(t + h)x - U(t)x = U(t)(U(h)x - x)$이므로 (다)가 성립한다.

$x \in D(A)$이면 $\langle Ax, e \rangle = \lim_{h \to 0}\frac{i}{h}(e^{-i\lambda(e)h} - 1)c_x(e) = \lambda(e)c_x(e)$이므로 이것은 $\ell^2(E)$에 들고 $Ax = \sum_e \lambda(e)c_x(e)e$이다. 거꾸로 $\lambda c_x \in \ell^2(E)$이면 $y = \sum_e \lambda(e)c_x(e)e$가 있다. $q(h, \lambda) = \frac{i}{h}(e^{-i\lambda h} - 1) - \lambda$는 $0$으로 가고, $|e^{-i\lambda h} - 1| = |\int_0^h \lambda e^{-i\lambda s}ds| \le |\lambda h|$이므로 $|q| \le 2|\lambda|$이다. 따라서 $\lVert \frac{i}{h}(U(h)x - x) - y \rVert$는 $0$으로 가고 $x \in D(A)$이다.

(iv) 전사인 유니터리 사상의 합성과 역은 유니터리 사상이므로 (가), (나)는 분명하고, $W$가 노름을 지키므로 (다)가 성립한다. $W\frac{i}{h}(U(h)x - x) = \frac{i}{h}(WU(h)W^{-1}Wx - Wx)$가 수렴하는 것은 정확히 $\frac{i}{h}(U(h)x - x)$가 수렴할 때이고, 극한은 $WAx$이다.
:::

## 예시와 반례

:::example[두 상태 사이를 오가는 군]
$H = \mathbb{C}^2$에 표준내적을 주고 $\omega > 0$, $B(x_1, x_2) = (\omega x_2, \omega x_1)$이라 합시다. $B$는 자기수반이고 $B^2 = \omega^2i_H$이므로 (6)의 (i)의 급수를 짝수 항과 홀수 항으로 나누면
$$
U(t) = \cos(\omega t)\,i_H - \frac{i\sin(\omega t)}{\omega}B
$$
입니다. 처음에 $(1, 0)$이던 벡터는 시각 $t$에 $(\cos\omega t, -i\sin\omega t)$이고, 둘째 성분의 절댓값의 제곱은 $\sin^2\omega t$입니다. 시각 $\pi/(2\omega)$에 모두 둘째 상태로 옮겨 갔다가 시각 $\pi/\omega$에 첫째 상태로 돌아옵니다.

(6)의 (iii)으로도 같은 답을 얻습니다. $e_\pm = 2^{-1/2}(1, \pm 1)$은 $B$의 고유벡터이고 고윳값은 $\pm\omega$입니다. $(1, 0) = 2^{-1/2}(e_+ + e_-)$이므로 $U(t)(1, 0) = 2^{-1/2}(e^{-i\omega t}e_+ + e^{i\omega t}e_-)$이고, 계산하면 위와 같습니다.
:::

:::example[공명하는 외력은 해를 계속 키운다]
$e$가 단위벡터이고 $Ae = \lambda e$라 합시다. 외력이 $f(t) = ce^{-i\mu t}e$이고 $u(0) = 0_H$이면 뒤아멜 공식에서
$$
u(t) = -ice^{-i\lambda t}\Bigl(\int_0^t e^{i(\lambda - \mu)s}ds\Bigr)e
$$
입니다. $\mu \ne \lambda$이면 $\lVert u(t) \rVert = 2|c|\,|\sin((\lambda - \mu)t/2)|/|\lambda - \mu|$로 유계입니다. $\mu = \lambda$이면 $\lVert u(t) \rVert = |c|\,|t|$입니다. (4)의 어림 $\lVert u(t) \rVert \le |c|\,|t|$가 등호로 이루어지는 경우입니다.
:::

:::counterexample[정의역 밖에서 출발한 벡터의 속도]
서로 다른 벡터 $e_1, e_2, \dots$ 전체가 $H$의 정규직교 기저이고 $\lambda(e_k) = k$라 합시다. $x = \sum_{k=1}^{\infty} \frac{1}{k}e_k$는 $H$의 벡터이지만 $\lambda(e_k)\langle x, e_k \rangle = 1$의 제곱의 합이 발산하므로 $D(A)$에 들지 않습니다. $U(t)x$는 모든 시각에 길이가 같고 연속으로 움직이지만, $U(t)$가 $D(A)$를 $D(A)$로 보내는 전단사이므로 어느 시각에도 $D(A)$에 들지 않고 미분할 수 없습니다.
:::

:::counterexample[작용소 노름으로는 연속이 아닌 군]
바로 위의 군에서 $h = \pi/k$이면 $U(h)e_k = e^{-i\pi}e_k = -e_k$이므로 $\lVert U(\pi/k) - i_H \rVert_{\mathrm{op}} \ge 2$입니다. $k$가 커지면 $\pi/k$는 $0$으로 가지만 이 노름은 $0$으로 가지 않습니다. 유니터리 군의 조건 (다)는 벡터를 하나 고정할 때마다의 연속이고, 작용소 노름의 연속으로 바꾸면 이런 군이 빠집니다.
:::

## 확인 질문

:::check[유니터리 군에서 $U(t)x$의 노름이 시각 1에서 3이면 시각 −5에서는 얼마인가?]
역시 $3$입니다. 모든 $U(t)$가 노름을 지키므로 $\lVert U(t)x \rVert = \lVert x \rVert$가 모든 실수 $t$에서 같습니다. 음수인 시각도 마찬가지입니다.
:::

:::check[$A$가 생성작용소이면 $2A + 3$도 생성작용소인가? 그 군은 무엇인가?]
그렇습니다. $V(t) = e^{-3it}U(2t)$는 유니터리 군이고, $t = 0$에서 미분하면 $i(V(h)x - x)/h$가 수렴하는 것은 정확히 $x \in D(A)$일 때이며 극한은 $2Ax + 3x$입니다. 에너지에 상수를 더하면 전체에 위상이 하나 곱해지고, 에너지를 두 배로 하면 시간이 두 배로 빨리 흐릅니다.
:::
