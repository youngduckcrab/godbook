---
title: 원점을 뺀 복소평면의 기본군
title_en: The Fundamental Group of the Punctured Plane
aliases: ["π₁(ℂ − {0}) ≅ ℤ", 원점을 뺀 평면은 단일연결이 아니다, 한 점을 뺀 평면, 위아래 두 반원, fundamental group of the punctured plane, punctured plane is not simply connected]
kind: theorem
field: algebraic-topology
msc: ["55Q05"]
level: undergrad
summary: 원점을 뺀 복소평면에서 1 에서의 닫힌 연속 경로의 경로류를 그 경로의 0 둘레의 감는 수로 보내는 함수는 기본군에서 정수의 덧셈군으로 가는 동형사상이고, 그 역은 n 을 η_n 의 경로류로 보낸다. 그래서 두 닫힌 연속 경로가 원점을 지나지 않고 경로 호모토픽인 것은 정확히 감는 수가 같을 때이다. 모든 점에서 기본군은 정수의 덧셈군과 동형이고, 한 점을 뺀 복소평면은 단일연결이 아니어서 복소평면과 위상동형이 아니며, 1 에서 −1 로 가는 위와 아래의 두 반원은 원점을 뺀 평면 안에서 경로 호모토픽이 아니다.
requires: [set, subset, function, function-composition, inverse-function, injective-surjective-bijective, real-number-arithmetic, interval, group, group-isomorphism, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, complex-exponential-function, periodicity-of-trigonometric-functions, unit-circle-parametrization, continuity-of-complex-operations, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, homeomorphism, path-connected-subsets-of-reals, circle-from-interval, continuous-path, path-connected-space, path-homotopy, groupoid-laws-for-paths, fundamental-group, change-of-base-point, induced-homomorphism, simply-connected-space, retraction, deformation-retraction, fundamental-group-of-circle, winding-number, properties-of-winding-number]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, 두 반원의 Example, content/homotopy.tex:63–72; exercises.tex 의 Set #4, 연습문제 4.9 (151)"
    checked: original
    note: "출처의 Example 은 γ(t) = (cos πt, sin πt), γ′(t) = (cos πt, −sin πt) 가 ℝ² 에서는 앞 Example 의 직선 호모토피로 경로 호모토픽이지만 ℝ² − {(0, 0)} 에서는 경로 호모토픽이 아니라고 적고, 이것이 쉽지 않은 사실이며 연습문제 4.9 의 결과로 볼 수 있다고만 한다. 직선 호모토피가 안 되는 까닭으로 F(½, ½) = (0, 0) 을 든다. 이 항목의 (5)가 그 주장이고, 반례 '위아래 두 반원 사이의 직선 호모토피'가 F(½, ½) = 0 의 계산이다. 출처는 두 경로를 (0, 1) 에서 (0, −1) 로 가는 경로라 적지만, 적힌 식으로는 t = 0 에서 (1, 0), t = 1 에서 (−1, 0) 이다. 이 항목은 1 에서 −1 로 가는 경로로 적었다. 연습문제 4.9 는 n ≥ 2 에서 ℝⁿ − {0} 이 S^{n−1} × (0, ∞) 와 위상동형임을 보이고 단일연결인지 묻는다. 이 항목의 (3)이 n = 2 의 답이다."
  - ref: beck-first-course-complex-analysis
    loc: "Antiderivatives Again 절, Definition(simply connected), Example ex_simplyconn, Corollary cor_simplyconnectedprimitive 뒤의 둘째 문단, source/sec_antiderivagain.ptx:56–66, 70–83, 107–122"
    checked: original
    note: "출처 Example ex_simplyconn 은 ℂ − {0} 이 단일연결이 아니라는 까닭으로 단위원이 ℂ − {0} 안에서 축약가능하지 않다는 것을 들고, 뒤 문단은 1/z 가 ℂ − {0} 에서 원시함수를 갖지 않는다는 것(Example ex_antiderivnotexist)에서 ℂ − {0} 이 단일연결이 아니라는 것이 따른다고 하며 이것은 훨씬 쉽게 볼 수 있다고 적는다. 출처의 단일연결은 영역 안의 모든 닫힌 경로가 그 영역 안에서 축약가능하다는 것(γ ∼_G 0)으로 정의한 영역의 성질이다. 이 항목의 (3)의 p = 0 경우가 같은 주장이고, 이 항목은 원시함수 대신 변형 수축과 원의 기본군으로 보인다."
  - ref: lebl-guide-complex-analysis
    loc: "4.3절 Simply connected domains, Definition 4.3.1 뒤 문단과 Exercise 4.3.1 (p.99); 4.5절 Homotopy version of Cauchy ★, Exercise 4.5.4 (p.112)"
    checked: original
    note: "출처 Definition 4.3.1 은 단일연결을 호몰로지(모든 순환의 감는 수가 바깥 점에서 0)로 정의하고, 뒤 문단은 ℂ − {0} 을 단일연결이 아닌 영역의 예로 들며, Exercise 4.3.1(b) 는 ℂ − {0} 이 단일연결이 아님을 보이라고 한다. 이 항목의 (3)의 p = 0 경우가 기본군으로 정의한 단일연결에 대해 같은 주장이다. 출처 Exercise 4.5.4 는 ℂ − {0} 의 닫힌 조각마다 C¹ 인 경로가 ℂ − {0} 안에서 단위원 위의 경로와, 다시 어떤 n ∈ ℤ 에 대한 e^{int}(t ∈ [0, 2π]) 와 homotopic 임을 보이라는 문제이고, 이 항목의 (1)의 끝 문장(γ 는 n = W(γ, 0) 에 대한 η_n 과 경로 호모토픽)이 연속 경로와 경로 호모토피에 대해 같은 결론이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 실수를 복소수로 옮기는 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 원 $\mathbb{T}$는 [[unit-circle-parametrization]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다. 함수 $e$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토픽은 [[path-homotopy]]의 것이며, 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이다. 단일연결 공간은 [[simply-connected-space]]의 것이고, 위상동형은 [[homeomorphism|위상동형사상]]의 것이며, 동형사상과 $\cong$은 [[group-isomorphism|군 동형사상]]의 것이다. 닫힌 연속 경로 $\eta_n$은 [[fundamental-group-of-circle|원의 기본군]]의 것이고, 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. $(\mathbb{Z}, +)$는 정수의 덧셈군이다.

$\mathbb{C} - \{0\}$의 연속 경로는 값이 모두 $\mathbb{C} - \{0\}$에 드는 $\mathbb{C}$의 연속 경로와 같다([[continuous-path]]의 (5)). 그래서 $1$에서의 $\mathbb{C} - \{0\}$의 닫힌 연속 경로 $\gamma$는 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않으므로 $W(\gamma, 0)$이 정해진다. 아래에서 $[\gamma]$는 $\mathbb{C} - \{0\}$에서의 경로류이다. 다음이 성립한다.

1. (밑점 $1$에서의 동형) $1$에서의 $\mathbb{C} - \{0\}$의 닫힌 연속 경로 $\gamma$에 대하여 $W(\gamma, 0)$은 경로류 $[\gamma]$에만 따른다. $[\gamma]$를 $W(\gamma, 0)$으로 보내는 함수는 군 $\pi_1(\mathbb{C} - \{0\}, 1)$에서 $(\mathbb{Z}, +)$로의 동형사상이고, 그 역함수는 정수 $n$을 $\mathbb{C} - \{0\}$의 닫힌 연속 경로로 본 $\eta_n$의 경로류 $[\eta_n]$으로 보낸다. 따라서 $1$에서의 $\mathbb{C} - \{0\}$의 두 닫힌 연속 경로 $\gamma$, $\delta$가 $\mathbb{C} - \{0\}$에서 경로 호모토픽인 것은 정확히 $W(\gamma, 0) = W(\delta, 0)$일 때이고, $\gamma$는 $n = W(\gamma, 0)$에 대한 $\eta_n$과 $\mathbb{C} - \{0\}$에서 경로 호모토픽이다.
2. (모든 밑점) $\mathbb{C} - \{0\}$은 경로연결 공간이고, 모든 $z_0 \in \mathbb{C} - \{0\}$에서 $\pi_1(\mathbb{C} - \{0\}, z_0) \cong \mathbb{Z}$이다. 여기서 $\mathbb{Z}$는 군 $(\mathbb{Z}, +)$이다.
3. (단일연결이 아니다) 모든 복소수 $p$에서 $\mathbb{C} - \{p\}$는 단일연결 공간이 아니다.
4. (복소평면과 위상동형이 아니다) 모든 복소수 $p$에서 $\mathbb{C}$와 $\mathbb{C} - \{p\}$는 위상동형이 아니다.
5. (위아래 두 반원) $s \in [0, 1]$에서의 값이 $e(s/2)$, $e(-s/2)$인 함수를 각각 $\alpha$, $\beta$라 하자. $\alpha$와 $\beta$는 $1$에서 $-1$로 가는 $\mathbb{C} - \{0\}$의 연속 경로이고 $\alpha \ast \beta^- = \eta_1$이다. $\alpha$와 $\beta$는 $\mathbb{C}$에서는 경로 호모토픽이지만 $\mathbb{C} - \{0\}$에서는 경로 호모토픽이 아니다.
:::

:::english
Complex numbers and $i$ are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus and the circle $\mathbb{T}$ as in their entries. $\mathbb{C}$ carries the metric topology of the complex plane and its subsets the subspace topology. The function $e$ is as in the entry on the circle obtained from an interval. Paths, constant paths, reverse paths $\gamma^-$ and concatenations $\gamma \ast \delta$ are as in the entry on continuous paths; path homotopy, the fundamental group $\pi_1(X, x_0)$, simply connected spaces, homeomorphisms, group isomorphisms and $\cong$ are as in their entries. The loops $\eta_n$ are as in the entry on the fundamental group of the circle, and the winding number $W(\gamma, a)$ as in the entry on the winding number. $(\mathbb{Z}, +)$ is the additive group of integers.

Paths in $\mathbb{C} - \{0\}$ are the same as paths in $\mathbb{C}$ with all values in $\mathbb{C} - \{0\}$. So a loop $\gamma$ in $\mathbb{C} - \{0\}$ at $1$ is a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$ whose image misses $0$, and $W(\gamma, 0)$ is defined. Below, $[\gamma]$ denotes the path class in $\mathbb{C} - \{0\}$. Then the following hold.

1. (Isomorphism at the base point $1$) For a loop $\gamma$ in $\mathbb{C} - \{0\}$ at $1$, $W(\gamma, 0)$ depends only on the class $[\gamma]$. The function sending $[\gamma]$ to $W(\gamma, 0)$ is an isomorphism from the group $\pi_1(\mathbb{C} - \{0\}, 1)$ to $(\mathbb{Z}, +)$, whose inverse sends an integer $n$ to the class $[\eta_n]$ of $\eta_n$ regarded as a loop in $\mathbb{C} - \{0\}$. Hence two loops $\gamma$, $\delta$ in $\mathbb{C} - \{0\}$ at $1$ are path homotopic in $\mathbb{C} - \{0\}$ exactly when $W(\gamma, 0) = W(\delta, 0)$, and $\gamma$ is path homotopic in $\mathbb{C} - \{0\}$ to $\eta_n$ for $n = W(\gamma, 0)$.
2. (Every base point) $\mathbb{C} - \{0\}$ is path connected, and $\pi_1(\mathbb{C} - \{0\}, z_0) \cong \mathbb{Z}$ for every $z_0 \in \mathbb{C} - \{0\}$, where $\mathbb{Z}$ is the group $(\mathbb{Z}, +)$.
3. (Not simply connected) For every complex number $p$, $\mathbb{C} - \{p\}$ is not simply connected.
4. (Not homeomorphic to the plane) For every complex number $p$, $\mathbb{C}$ and $\mathbb{C} - \{p\}$ are not homeomorphic.
5. (Upper and lower half circles) Let $\alpha$, $\beta$ be the functions with values $e(s/2)$, $e(-s/2)$ at $s \in [0, 1]$. Then $\alpha$ and $\beta$ are paths in $\mathbb{C} - \{0\}$ from $1$ to $-1$ and $\alpha \ast \beta^- = \eta_1$. The paths $\alpha$ and $\beta$ are path homotopic in $\mathbb{C}$ but not in $\mathbb{C} - \{0\}$.
:::

## 직관

원점을 뺀 평면은 원 $\mathbb{T}$로 변형 수축됩니다. 각 점을 원점에서 나가는 반직선을 따라 원 위로 옮기면 되고, 그동안 원점을 지나지 않기 때문입니다. 변형 수축은 기본군을 바꾸지 않으므로 원점을 뺀 평면의 기본군은 원의 기본군, 곧 정수의 덧셈군입니다. 여기에 감는 수를 붙이면 그 동형이 구체적으로 보입니다. $1$에서의 닫힌 연속 경로의 경로류는 그 경로가 원점 둘레를 몇 번 도는지로 꼭 하나 정해집니다.

평면 전체에서는 닫힌 연속 경로가 모두 한 점으로 오므라들지만, 원점을 빼면 원점을 감은 경로는 원점에 걸려 오므라들 수 없습니다. (5)의 두 반원은 둘 다 $1$에서 $-1$로 가지만 원점의 위쪽과 아래쪽으로 갈립니다. 하나를 가고 다른 하나를 거꾸로 돌아오면 원점을 한 바퀴 도는 $\eta_1$이 되므로, 원점을 지나지 않고는 한쪽을 다른 쪽으로 옮길 수 없습니다.

## 증명

:::idea
변형 수축 $\mathbb{C} - \{0\} \to \mathbb{T}$가 주는 동형 $j_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{C} - \{0\}, 1)$과 원의 기본군의 동형 $\phi_0 : \pi_1(\mathbb{T}, 1) \to \mathbb{Z}$를 잇습니다. 원 위의 닫힌 연속 경로에서는 감는 수가 $\phi_0$의 값과 같으므로, "감는 수를 읽는 함수"는 $\phi_0 \circ (j_*)^{-1}$이고 동형사상입니다. 나머지는 이것의 따름입니다.
:::

:::hint
(5)에서 $\alpha \ast \beta^-$의 $s \ge \tfrac{1}{2}$에서의 값 $\beta(2 - 2s) = e(s - 1)$을 $e(s)$와 견주어 보십시오.
:::

:::proof
아래에서 "성질 (2)"는 [[properties-of-winding-number|감는 수의 성질]]의 번호, "원 (3)"은 [[fundamental-group-of-circle|원의 기본군]]의 번호, "변형 수축 (4)"는 [[deformation-retraction|변형 수축]]의 번호, "연산 (2)"는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호, "부분공간 (2)"는 [[subspace-and-continuity]]의 번호이다. $X = \mathbb{C} - \{0\}$으로 쓴다. 원 $\mathbb{T}$의 원소의 절댓값은 $1$이므로 $\mathbb{T} \subseteq X$이고, $j : \mathbb{T} \to X$는 포함함수이다([[retraction]]).

**(1).** $a \in \pi_1(X, 1)$이고 $\gamma$, $\delta \in a$라 하자. $\gamma$와 $\delta$는 $1$에서의 $X$의 닫힌 연속 경로이고 $X$에서 경로 호모토픽이므로, 성질 (2)의 (ii)를 점 $0$, 밑점 $1$에 쓰면 $W(\gamma, 0) = W(\delta, 0)$이다. 따라서 $\Psi(a) = W(\gamma, 0)$($\gamma \in a$)로 함수 $\Psi : \pi_1(X, 1) \to \mathbb{Z}$가 정해진다($\Psi$는 이 증명 안에서만 쓰는 이름이다).

변형 수축 (4)의 (iii)에 의해 $X$에서 $\mathbb{T}$로의 변형 수축이 있고, $1 \in \mathbb{T}$이므로 [[deformation-retraction|변형 수축]]의 (2)에 의해 $1$에서의 $j_* : \pi_1(\mathbb{T}, 1) \to \pi_1(X, 1)$은 동형사상이다. $b \in \pi_1(\mathbb{T}, 1)$이고 $\eta \in b$이면 [[induced-homomorphism]]의 정의에 의해 $j_*(b) = [j \circ \eta]$이다. $j \circ \eta$는 $\eta$와 같은 값을 갖는 $X$의 닫힌 연속 경로이고 그 값은 모두 $\mathbb{T}$에 들므로, [[winding-number|감는 수]]의 (4)에 의해
$$
\begin{aligned}
\Psi(j_*(b)) &= W(\eta, 0) \\
&= \phi_0([\eta]) = \phi_0(b)
\end{aligned}
$$
이다. 곧 $\Psi \circ j_* = \phi_0$이다. 원 (3)에 의해 $\phi_0$은 $\pi_1(\mathbb{T}, 1)$에서 $(\mathbb{Z}, +)$로의 동형사상이다. [[group-isomorphism|군 동형사상]]의 (1)에 의해 $(j_*)^{-1}$은 동형사상이고
$$
\Psi = \Psi \circ j_* \circ (j_*)^{-1} = \phi_0 \circ (j_*)^{-1}
$$
이므로, 그 (2)에 의해 $\Psi$는 동형사상이다. 그 역함수는 $j_* \circ \phi_0^{-1}$이다. 원 (4)에 의해 $\phi_0^{-1}(n) = [\eta_n]$($\mathbb{T}$에서의 경로류)이므로 $j_*(\phi_0^{-1}(n))$은 $X$의 닫힌 연속 경로로 본 $\eta_n$의 $X$에서의 경로류이다.

$\gamma$, $\delta$가 $1$에서의 $X$의 닫힌 연속 경로이면, 경로류의 정의에 의해 $\gamma$와 $\delta$가 $X$에서 경로 호모토픽인 것은 정확히 $[\gamma] = [\delta]$일 때이고, $\Psi$가 단사이므로 이것은 정확히 $W(\gamma, 0) = W(\delta, 0)$일 때이다. $n = W(\gamma, 0)$이면 $\Psi([\eta_n]) = n = \Psi([\gamma])$이므로 $[\gamma] = [\eta_n]$이다.

**(2).** [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)에 의해 $\mathbb{T}$는 경로연결 공간이고, 변형 수축 (4)의 (iii)에 의해 $X$는 $\mathbb{T}$로 변형 수축되므로 [[deformation-retraction|변형 수축]]의 (3)의 (ii)에 의해 $X$는 경로연결 공간이다. $z_0 \in X$이면 [[change-of-base-point|밑점 바꾸기]]의 (7)에 의해 $\pi_1(X, z_0) \cong \pi_1(X, 1)$이고, (1)에 의해 $\pi_1(X, 1) \cong \mathbb{Z}$이므로 [[group-isomorphism|군 동형사상]]의 (2)에 의해 $\pi_1(X, z_0) \cong \mathbb{Z}$이다.

**(3).** 먼저 $p = 0$이라 하자. 원 (6)에 의해 $\mathbb{T}$는 단일연결 공간이 아니고, $X$는 $\mathbb{T}$로 변형 수축되므로 [[deformation-retraction|변형 수축]]의 (3)의 (iii)에 의해 $X$도 단일연결 공간이 아니다.

이제 $p$가 아무 복소수라 하자. $z \in X$이면 $z + p \ne p$이고, $w \in \mathbb{C} - \{p\}$이면 $w - p \ne 0$이다. 따라서 $h(z) = z + p$, $k(w) = w - p$로 함수 $h : X \to \mathbb{C} - \{p\}$, $k : \mathbb{C} - \{p\} \to X$가 정해지고, $k \circ h$와 $h \circ k$는 각각 $X$와 $\mathbb{C} - \{p\}$ 위의 항등함수이다. 연산 (2)에 의해 항등함수 $\mathbb{C} \to \mathbb{C}$와 상수함수는 연속이고, 부분공간 (2)에 의해 항등함수를 $X$로 제한한 것도 연속이므로, 연산 (3)에 의해 $z$에서의 값이 $z + p$인 함수 $X \to \mathbb{C}$는 연속이다. [[subspace-and-continuity]]의 (3)의 (i)에 의해 공역을 $\mathbb{C} - \{p\}$로 줄인 $h$도 연속이다. 같은 식으로 $k$도 연속이다. [[homeomorphism|위상동형사상]]의 (5)에 의해 $h$는 위상동형사상이다. $X$가 단일연결 공간이 아니므로 [[simply-connected-space]]의 (3)에 의해 $\mathbb{C} - \{p\}$도 단일연결 공간이 아니다.

**(4).** [[simply-connected-space]]의 (4)의 (iii)에 의해 $\mathbb{C}$는 단일연결 공간이다. $\mathbb{C}$에서 $\mathbb{C} - \{p\}$로의 위상동형사상이 있으면 그 (3)에 의해 $\mathbb{C} - \{p\}$도 단일연결 공간이어야 하는데, 이것은 (3)과 어긋난다.

**(5).** [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)을 $x = 0$과 $y = \tfrac{1}{2}$, $y = -\tfrac{1}{2}$에 쓰면 $s$에서의 값이 $s/2$, $-s/2$인 함수 $[0, 1] \to \mathbb{R}$는 연속이고, $e : \mathbb{R} \to \mathbb{T}$는 연속이므로([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (i)) [[composition-of-continuous-maps|연속함수의 합성]]에 의해 $\alpha$, $\beta$는 $\mathbb{T}$의 연속 경로이다. [[continuous-path]]의 (5)에 의해 이것들은 $X$의 연속 경로이고 $\mathbb{C}$의 연속 경로이다. $\alpha(0) = \beta(0) = e(0) = 1$이다. 그 (1)의 (ii)에 의해 $e(-\tfrac{1}{2}) = e(-\tfrac{1}{2} + 1) = e(\tfrac{1}{2})$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(\tfrac{1}{2}) = \exp(\pi i) = -1$이다. 따라서 $\alpha$와 $\beta$는 $1$에서 $-1$로 간다.

$\alpha \ast \beta^-$를 계산한다. $s \le \tfrac{1}{2}$이면 $(\alpha \ast \beta^-)(s) = \alpha(2s) = e(s)$이다. $s \ge \tfrac{1}{2}$이면 $(\alpha \ast \beta^-)(s) = \beta^-(2s - 1) = \beta(2 - 2s) = e(s - 1) = e(s)$이다(마지막 등호는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)). 원 (1)에 의해 $\eta_1 = e_0$, 곧 모든 $s \in [0, 1]$에서 $\eta_1(s) = e(s)$이므로 $\alpha \ast \beta^- = \eta_1$이다.

$\mathbb{C}$는 단일연결 공간이므로([[simply-connected-space]]의 (4)의 (iii)) 그 (2)의 (b)에 의해 $\alpha$와 $\beta$는 $\mathbb{C}$에서 경로 호모토픽이다.

$\alpha$와 $\beta$가 $X$에서 경로 호모토픽이라 하자. 그러면 $X$에서의 경로류로 $[\alpha] = [\beta]$이고, [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 (2)의 (i), (ii)와 (5)의 (ii)에 의해
$$
\begin{aligned}
[\eta_1] = [\alpha \ast \beta^-] &= [\alpha][\beta^-] \\
&= [\beta][\beta^-] = [c]
\end{aligned}
$$
이다. 여기서 $c$는 $1$의 상수 연속 경로이다. (1)에 의해 $W(\eta_1, 0) = W(c, 0)$이어야 하는데, 성질 (5)에 의해 $W(\eta_1, 0) = 1$이고 $W(c, 0) = 0$이다. 이 어긋남에 의해 $\alpha$와 $\beta$는 $X$에서 경로 호모토픽이 아니다.
:::

## 예시와 반례

:::example[$\eta_1 \ast \eta_1$과 $\eta_2$]
$\eta_1 \ast \eta_1$과 $\eta_2$는 $1$에서의 $\mathbb{C} - \{0\}$의 닫힌 연속 경로입니다. [[properties-of-winding-number|감는 수의 성질]]의 (3)과 (5)의 (ii)에 의해 $W(\eta_1 \ast \eta_1, 0) = 1 + 1 = 2 = W(\eta_2, 0)$이므로, (1)에 의해 두 경로는 $\mathbb{C} - \{0\}$에서 경로 호모토픽입니다. 원을 한 바퀴 돌고 다시 한 바퀴 도는 것과, 같은 시간 동안 두 배 빠르게 두 바퀴 도는 것은 원점을 지나지 않고 서로 옮길 수 있습니다.
:::

:::counterexample[위아래 두 반원 사이의 직선 호모토피]
(5)의 $\alpha$, $\beta$에 대하여 $F(s, t) = (1 - t)\alpha(s) + t\beta(s)$는 [[path-homotopy]]의 (2)에 의해 $\mathbb{C}$에서 $\alpha$에서 $\beta$로의 경로 호모토피이지만, $\mathbb{C} - \{0\}$으로 가는 함수가 아닙니다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)와 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\alpha(\tfrac{1}{2}) = e(\tfrac{1}{4}) = \exp(i\pi/2) = i$이고 $\beta(\tfrac{1}{2}) = e(-\tfrac{1}{4}) = e(\tfrac{3}{4}) = \exp(3\pi i/2) = -i$이므로 $F(\tfrac{1}{2}, \tfrac{1}{2}) = \tfrac{1}{2}(i - i) = 0$입니다. (5)는 이 호모토피만이 아니라 $\mathbb{C} - \{0\}$ 안의 어떤 경로 호모토피도 없다는 것입니다.
:::

## 확인 질문

:::check[$\eta_1$과 $\eta_{-1}$은 $\mathbb{C} - \{0\}$에서 경로 호모토픽인가?]
아닙니다. [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)에 의해 $W(\eta_1, 0) = 1$이고 $W(\eta_{-1}, 0) = -1$이어서 감는 수가 다르므로, (1)에 의해 경로 호모토픽이 아닙니다. $\mathbb{C}$에서는 둘 다 $1$의 상수 연속 경로와 경로 호모토픽이므로 서로 경로 호모토픽입니다([[simply-connected-space]]의 (2)와 (4)의 (iii)).
:::

:::check[(3)에서 $\mathbb{C} - \{p\}$와 $\mathbb{C} - \{q\}$가 위상동형인지 알 수 있는가?]
(3)의 결론만으로는 알 수 없습니다. 둘 다 단일연결이 아니라는 것은 둘이 위상동형이라는 것도, 아니라는 것도 말해 주지 않습니다. 그러나 (3)의 증명의 평행이동 $h$로 보면 $\mathbb{C} - \{0\}$은 $\mathbb{C} - \{p\}$와도 $\mathbb{C} - \{q\}$와도 위상동형이므로, [[homeomorphism|위상동형사상]]의 (3)에 의해 $\mathbb{C} - \{p\}$와 $\mathbb{C} - \{q\}$는 위상동형입니다.
:::
