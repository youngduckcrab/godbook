---
title: 양의 작용소의 제곱근과 극분해
title_en: Square Roots of Positive Operators and the Polar Decomposition
aliases: [양의 작용소의 제곱근, 작용소의 절댓값, 작용소의 극분해, 부분등거리 작용소, 콤팩트 작용소의 특잇값 분해, square root of a positive operator, polar decomposition, partial isometry, singular values of a compact operator]
kind: theorem
field: functional-analysis
msc: ["47A05", "47B65"]
level: grad
summary: 양의 작용소에는 양의 제곱근이 꼭 하나 있다는 것과, 두 힐베르트 공간 사이의 모든 유계 작용소가 자기 절댓값과 부분등거리 작용소의 곱으로 꼭 한 가지로 쓰인다는 정리. 자기수반작용소를 곱이 영인 두 양의 작용소의 차로 쓰고, 콤팩트 작용소를 특잇값으로 전개한다.
requires: [normed-space, hilbert-space, hilbert-space-adjoint, orthogonal-decomposition-of-a-hilbert-space, unitary-and-normal-operators, continuous-functional-calculus-for-self-adjoint-operators, compact-operator, positive-semidefinite-square-root, polar-decomposition, self-adjoint-operator, extension-from-a-dense-subspace, spectral-theorem-for-compact-self-adjoint-operators]
proof: full
sources:
  - ref: thill-normed-star-algebras
    loc: "(12.3) (p.39), (18.1), (18.2) (p.62), (19.5) (p.65), (19.8), (19.10) (p.66), (19.13) (p.66, 증명 p.67)"
    checked: original
    note: "(19.5)는 C*-대수의 양의 원소의 제곱근이 하나뿐이라는 것으로 (1), (19.8)과 (19.10)은 절댓값과 그 노름으로 (2), (19.13)은 양의 부분과 음의 부분이 같은 두 식으로 정해진다는 것으로 (5)에 해당한다. (18.1)과 (18.2)는 (4)의 (iii)에 해당한다. 거기서 출처는 에르미트 바나흐 *-대수의 가역원 a 를 유니터리 원소와 양의 원소의 곱 up 로 쓰고 그것이 하나뿐이라는 것과 p 가 a*a 의 양의 제곱근이라는 것을 보인다. 가역이 아닌 작용소와 부분등거리 작용소는 그 정리의 범위 밖이다."
  - ref: arcozzi-functional-analysis
    loc: "7.9.1절의 (ii) (p.228)"
    checked: original
    note: "제곱근과 절댓값을 얻는 데 쓰는 연속 함수 계산이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7.0.5, 7.0.6 Polar Decomposition Theorem (p.31)"
    checked: original
    note: "(1), (2)와 (4)의 (i)에 해당한다. |T|x 를 Tx 로 보내는 거리를 보존하는 사상을 폐포까지 넓히는 증명이고, 이 항목의 (4)와 같은 길이다. 제곱근의 존재는 함수 계산이나 다른 책의 증명을 가리킨다. 출처도 선택 공리를 쓰지 않는다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.3.8 (vi), (vii) (pp.8–9), 2.3.10 (p.9)"
    checked: original
    note: "C*-대수의 자기수반 원소의 양의 부분과 음의 부분, 양의 원소의 제곱근의 존재와 유일성이다. (5)와 (1)에 해당한다. 2.3.10 은 유일성을 선택 공리 없이 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$는 [[normed-space|노름공간]]의 것이고 $H$, $H_1$, $H_2$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. 수반작용소 $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]], 직교사영 $\operatorname{proj}_M$과 직교 여공간 $M^\perp$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]], 내적을 보존하는 유니터리 사상은 [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 것이다. 양의 작용소와, 자기수반작용소 $T$에 연속함수를 대입한 $f(T)$는 [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]]의 것이다.

**부분등거리 작용소.** $V \in \mathscr{L}(H_1, H_2)$가 모든 $x \in (\operatorname{Ker} V)^\perp$에서 $\lVert Vx \rVert = \lVert x \rVert$를 만족할 때 $V$를 **부분등거리 작용소**(partial isometry)라 한다.

다음이 성립한다.

1. (제곱근) $A \in \mathscr{L}(H)$가 양의 작용소이면 $S^2 = A$인 양의 작용소 $S \in \mathscr{L}(H)$가 정확히 하나 있다. 이것을 $A$의 **양의 제곱근**이라 하고 $\sqrt{A}$로 쓴다. $A$와 교환하는 모든 $R \in \mathscr{L}(H)$는 $\sqrt{A}$와 교환하고, $\operatorname{Ker} \sqrt{A} = \operatorname{Ker} A$이고 $\lVert \sqrt{A} \rVert_{\mathrm{op}}^2 = \lVert A \rVert_{\mathrm{op}}$이다.
2. (절댓값) $T \in \mathscr{L}(H_1, H_2)$라 하자. $T^*T$는 $H_1$의 양의 작용소이다. $|T| = \sqrt{T^*T} \in \mathscr{L}(H_1)$를 $T$의 **절댓값**이라 한다. 모든 $x \in H_1$에서 $\lVert |T|x \rVert = \lVert Tx \rVert$이다. 따라서 $\operatorname{Ker} |T| = \operatorname{Ker} T$이고 $\lVert |T| \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$이다. $H_1 = H_2 \ne \{0_{H_1}\}$이고 $T$가 자기수반이면 $|T|$는 함수 $|t|$에 $T$를 대입한 것이다.
3. (부분등거리 작용소) $V \in \mathscr{L}(H_1, H_2)$가 부분등거리 작용소이면 $V^*V = \operatorname{proj}_{(\operatorname{Ker} V)^\perp}$이고, $\operatorname{Ran} V$는 닫혀 있으며, $VV^* = \operatorname{proj}_{\operatorname{Ran} V}$이다.
4. (**극분해**, polar decomposition) $T \in \mathscr{L}(H_1, H_2)$라 하자.
   - (i) $T = V|T|$이고 $\operatorname{Ker} V = \operatorname{Ker} T$인 부분등거리 작용소 $V \in \mathscr{L}(H_1, H_2)$가 정확히 하나 있다. 이때 $|T| = V^*T$이고 $\operatorname{Ran} V = \overline{\operatorname{Ran} T}$이다.
   - (ii) $T = WR$이고 $R \in \mathscr{L}(H_1)$가 양의 작용소, $W$가 부분등거리 작용소이며 $\operatorname{Ker} W = \operatorname{Ker} R$이면, $R = |T|$이고 $W = V$이다.
   - (iii) $T$가 전단사이고 $T^{-1}$이 유계이면, $|T|$는 전단사이고 그 역도 유계이며 $V = T|T|^{-1}$은 전사인 유니터리 사상이다.
5. (양의 부분과 음의 부분) $T \in \mathscr{L}(H)$가 자기수반이면 $T = T_+ - T_-$이고 $T_+T_- = o$인 양의 작용소 $T_+$, $T_-$가 정확히 한 쌍 있다. 그것은 $T_+ = \frac{1}{2}(|T| + T)$와 $T_- = \frac{1}{2}(|T| - T)$이다.
6. (콤팩트 작용소의 특잇값 분해) $T \in \mathscr{L}(H_1, H_2)$가 [[compact-operator|콤팩트 작용소]]이면 $|T|$도 콤팩트 작용소이다. $|T|$의 $0$이 아닌 고윳값 전체의 집합 $\Lambda$의 원소는 양수이고, 그것을 $T$의 **특잇값**이라 한다. $s \in \Lambda$마다 $|T|$의 고유공간 $\operatorname{Ker}(|T| - si_{H_1})$로의 직교사영을 $P_s$라 하면, (4)의 $V$에 대하여 노름공간 $\mathscr{L}(H_1, H_2)$의 순서 없는 합으로
   $$
   T = \sum_{s \in \Lambda} s\, VP_s
   $$
   이다. $B \subseteq \bigcup_{s \in \Lambda} \operatorname{Ker}(|T| - si_{H_1})$이고 모든 $s \in \Lambda$에서 $B \cap \operatorname{Ker}(|T| - si_{H_1})$가 $s$의 고유공간의 정규직교 기저이면, $\{Vu : u \in B\}$는 $H_2$의 정규직교 집합이고 모든 $x \in H_1$에서
   $$
   Tx = \sum_{u \in B} s(u)\,\langle x, u \rangle\, Vu
   $$
   이다. 여기서 $s(u)$는 $u$가 속하는 고윳값이다.
7. (실행렬과의 일치) $n$이 자연수이고 $A$가 $n \times n$ 실행렬이며 표준내적을 준 $\mathbb{R}^n$에서 $T = T_A$가 $A$가 정하는 사상이라 하자. $A$가 양의 준정부호이면 $\sqrt{T_A}$는 [[positive-semidefinite-square-root|양의 준정부호 제곱근]] $\sqrt{A}$가 정하는 사상이다. 아무 $A$에서나 $|T_A|$는 [[polar-decomposition|행렬의 극분해]]의 $R$가 정하는 사상이고, $A = UR$인 직교행렬 $U$가 정하는 사상은 $(\operatorname{Ker} T_A)^\perp$에서 (4)의 $V$와 같다.
:::

:::english
Here $H$, $H_1$, $H_2$ are Hilbert spaces over $\mathbb{K}$. Adjoints, orthogonal projections $\operatorname{proj}_M$, orthogonal complements and unitary maps (linear maps preserving inner products, not necessarily onto) are as in their entries; positive operators and $f(T)$ for self-adjoint $T$ are as in the entry on the continuous functional calculus.

**Partial isometry.** $V \in \mathscr{L}(H_1, H_2)$ is a partial isometry when $\lVert Vx \rVert = \lVert x \rVert$ for every $x \in (\operatorname{Ker} V)^\perp$.

1. (Square root) A positive $A \in \mathscr{L}(H)$ has exactly one positive $S \in \mathscr{L}(H)$ with $S^2 = A$, written $\sqrt{A}$. Every operator commuting with $A$ commutes with $\sqrt{A}$; $\operatorname{Ker} \sqrt{A} = \operatorname{Ker} A$ and $\lVert \sqrt{A} \rVert_{\mathrm{op}}^2 = \lVert A \rVert_{\mathrm{op}}$.
2. (Absolute value) For $T \in \mathscr{L}(H_1, H_2)$ the operator $T^*T$ is positive; put $|T| = \sqrt{T^*T}$. Then $\lVert |T|x \rVert = \lVert Tx \rVert$ for all $x$, so $\operatorname{Ker} |T| = \operatorname{Ker} T$ and the norms agree. For self-adjoint $T$ on $H_1 = H_2 \ne \{0_{H_1}\}$, $|T|$ is the function $|t|$ of $T$.
3. (Partial isometries) If $V$ is a partial isometry, then $V^*V = \operatorname{proj}_{(\operatorname{Ker} V)^\perp}$, $\operatorname{Ran} V$ is closed and $VV^* = \operatorname{proj}_{\operatorname{Ran} V}$.
4. (Polar decomposition) Let $T \in \mathscr{L}(H_1, H_2)$. (i) There is exactly one partial isometry $V$ with $T = V|T|$ and $\operatorname{Ker} V = \operatorname{Ker} T$; then $|T| = V^*T$ and $\operatorname{Ran} V = \overline{\operatorname{Ran} T}$. (ii) If $T = WR$ with $R$ positive, $W$ a partial isometry and $\operatorname{Ker} W = \operatorname{Ker} R$, then $R = |T|$ and $W = V$. (iii) If $T$ is bijective with bounded inverse, then so is $|T|$, and $V = T|T|^{-1}$ is a unitary map onto $H_2$.
5. (Positive and negative parts) For self-adjoint $T \in \mathscr{L}(H)$ there is exactly one pair of positive operators with $T = T_+ - T_-$ and $T_+T_- = o$, namely $T_+ = \frac{1}{2}(|T| + T)$ and $T_- = \frac{1}{2}(|T| - T)$.
6. (Singular value decomposition of a compact operator) If $T \in \mathscr{L}(H_1, H_2)$ is compact, so is $|T|$. The set $\Lambda$ of nonzero eigenvalues of $|T|$, called the singular values of $T$, consists of positive numbers. With $P_s$ the orthogonal projection onto $\operatorname{Ker}(|T| - si_{H_1})$ and $V$ as in (4), $T = \sum_{s \in \Lambda} s\,VP_s$ as an unordered sum in $\mathscr{L}(H_1, H_2)$. If $B$ is a subset of the union of these eigenspaces whose intersection with each of them is an orthonormal basis of it, then $\{Vu : u \in B\}$ is an orthonormal set in $H_2$ and $Tx = \sum_{u \in B} s(u)\langle x, u \rangle Vu$ for all $x \in H_1$, where $s(u)$ is the eigenvalue of $u$.
7. (Agreement with real matrices) Let $A$ be a real $n \times n$ matrix and $T_A$ the map it defines on $\mathbb{R}^n$ with the standard inner product. If $A$ is positive semidefinite, $\sqrt{T_A}$ is the map defined by the matrix $\sqrt{A}$. For every $A$, $|T_A|$ is the map defined by the factor $R$ of the matrix polar decomposition, and an orthogonal matrix $U$ with $A = UR$ defines a map agreeing with the $V$ of (4) on $(\operatorname{Ker} T_A)^\perp$.
:::

## 직관

$0$이 아닌 복소수는 크기와 방향의 곱 $z = e^{i\theta}|z|$로 쓸 수 있습니다. 작용소에서 크기에 해당하는 것은 $|T| = \sqrt{T^*T}$입니다. 이것은 음이 아닌 수처럼 행동하는 양의 작용소이고, 벡터의 길이를 $T$와 똑같이 바꿉니다. $|T|x$와 $Tx$는 길이가 같으므로 $|T|x$를 $Tx$로 보내는 사상은 길이를 바꾸지 않습니다. 이 사상이 방향을 맡는 $V$입니다.

$z = 0$이면 방향이 정해지지 않습니다. 작용소에서도 $T$가 $0$으로 보내는 벡터에서는 방향을 정할 근거가 없습니다. 그래서 거기서는 $V$를 $0$으로 정하고, 이 약속으로 $V$가 하나로 정해집니다. 유한차원의 정사각행렬이라면 남은 부분을 아무 회전으로 채워 $V$를 직교행렬로 만들 수 있지만, 무한차원에서는 그럴 수 없는 경우가 있습니다. 한쪽으로 미는 작용소가 그렇습니다.

## 증명

:::idea
제곱근은 함수 $\sqrt{t}$를 대입하여 얻고, 하나뿐이라는 것은 $S = \sqrt{S^2}$이라는 합성의 등식에서 얻는다. 극분해의 $V$는 $|T|x$를 $Tx$로 보내는 사상을 $|T|$의 상의 폐포로 연장하고, 그 직교 여공간에서 $0$으로 둔 것이다.
:::

:::hint
$\lVert |T|x \rVert^2 = \langle |T|^2x, x \rangle$을 계산하라.
:::

:::hint
(5)의 유일성에서는 $(T_+ + T_-)^2$과 $(T_+ - T_-)^2$을 견주라.
:::

:::proof
공간이 영공간이면 모든 문장이 분명하므로, 연속함수를 대입하는 곳에서는 공간이 영공간이 아니라고 한다.

**(1).** 자기수반작용소의 연속 함수 계산의 (3)에 의해 $\operatorname{Sp}(A)$에는 음수가 없다. $r(t) = \sqrt{t}$를 대입한 $S = r(A)$는 $S^2 = A$인 양의 작용소이고, 같은 항목의 (4)에 의해 $A$와 교환하는 작용소와 교환한다. $S'$도 $S'^2 = A$인 양의 작용소라 하자. $g(t) = t^2$으로 두면 $\operatorname{Sp}(S')$에서 $r(g(t)) = t$이므로 같은 항목의 (6)에 의해 $S' = (r \circ g)(S') = r(S'^2) = r(A) = S$이다. $\lVert Sx \rVert^2 = \langle S^2x, x \rangle = \langle Ax, x \rangle$이므로 $Ax = 0_H$이면 $Sx = 0_H$이고, 거꾸로는 $A = S^2$에서 나온다. 노름의 등식은 힐베르트 공간 사이의 수반작용소의 (3)이다.

**(2).** $\langle T^*Tx, x \rangle = \lVert Tx \rVert^2 \ge 0$이고 $T^*T$는 [[self-adjoint-operator|자기수반작용소]]의 (3)에 의해 자기수반이므로 양의 작용소이다. $\lVert |T|x \rVert^2 = \langle |T|^2x, x \rangle = \langle T^*Tx, x \rangle = \lVert Tx \rVert^2$이다. 핵과 노름의 등식은 이것에서 나온다. $T$가 자기수반이면 $T^*T = T^2$이고, 함수 $|t| = \sqrt{t^2}$을 대입한 것은 양의 작용소이고 제곱이 $T^2$이므로 (1)에 의해 $|T|$이다.

**(3).** $M = (\operatorname{Ker} V)^\perp$, $P = \operatorname{proj}_M$이라 하자. $x - Px \in \operatorname{Ker} V$이므로 $Vx = VPx$이고 $\langle V^*Vx, x \rangle = \lVert VPx \rVert^2 = \lVert Px \rVert^2 = \langle Px, x \rangle$이다. $V^*V - P$는 자기수반이고 이차식이 $0$이므로 자기수반작용소의 (4)에 의해 $V^*V = P$이다. $V$를 $M$으로 제한한 것은 길이를 보존하므로 그 상 $\operatorname{Ran} V$는 완비이고 닫혀 있다. $Q = VV^*$는 자기수반이고 $Q^2 = VPV^* = VV^* = Q$이므로 직교사영이다. $QV = VP = V$이므로 $\operatorname{Ran} V \subseteq \operatorname{Ran} Q \subseteq \operatorname{Ran} V$이다.

**(4).** (i) $M = \overline{\operatorname{Ran} |T|}$라 하자. 자기수반작용소의 (7)의 (iv)에 의해 $M = (\operatorname{Ker} |T|)^\perp = (\operatorname{Ker} T)^\perp$이다. $|T|x = |T|x'$이면 (2)에 의해 $Tx = Tx'$이므로, $|T|x$를 $Tx$로 보내는 선형사상 $V_0 : \operatorname{Ran} |T| \to H_2$가 정해지고 길이를 보존한다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (5)와 (4)로 $M$까지 길이를 보존하게 연장하여 $\overline{V_0}$이라 하고 $V = \overline{V_0}\operatorname{proj}_M$이라 하자. $V|T| = T$이고 $\operatorname{Ker} V = M^\perp = \operatorname{Ker} T$이며 $V$는 부분등거리 작용소이다. $V'$도 조건을 만족하면 $V$와 $V'$은 $\operatorname{Ran} |T|$에서 같고 따라서 $M$에서 같으며, $M^\perp = \operatorname{Ker} T$에서 모두 $0$이므로 $V' = V$이다. (3)에 의해 $V^*T = V^*V|T| = \operatorname{proj}_M|T| = |T|$이다. $\operatorname{Ran} T \subseteq \operatorname{Ran} V$이고, $V$는 연속이며 $\operatorname{Ran} |T|$는 $M$에서 조밀하므로 $\operatorname{Ran} V = V(M) \subseteq \overline{\operatorname{Ran} T}$이다. $\operatorname{Ran} V$는 닫혀 있으므로 등호가 성립한다.

(ii) $\operatorname{Ran} R \subseteq (\operatorname{Ker} R)^\perp = (\operatorname{Ker} W)^\perp$이므로 (3)에 의해 $W^*WR = R$이다. 그래서 $T^*T = RW^*WR = R^2$이고 (1)에 의해 $R = |T|$이다. $\operatorname{Ker} W = \operatorname{Ker} |T| = \operatorname{Ker} T$이므로 (i)의 유일성에 의해 $W = V$이다.

(iii) 힐베르트 공간 사이의 수반작용소의 (6)에 의해 $T^*$와 $T^*T$는 가역이다. $|T|^2$이 가역이므로 $|T|$도 가역이고 $V = T|T|^{-1}$은 전단사이다. $\operatorname{Ker} V = \{0_{H_1}\}$이므로 $V$는 모든 벡터의 길이를 보존하고, (3)에 의해 $V^*V = i_{H_1}$이므로 유니터리 사상이다.

**(5).** $f_+(t) = \frac{1}{2}(|t| + t)$와 $f_-(t) = \frac{1}{2}(|t| - t)$는 음이 아니고 곱이 $0$이며 차가 $t$이다. 이것에 $T$를 대입하면 (2)에 의해 진술의 두 작용소를 얻는다. $A$, $B$가 양의 작용소이고 $T = A - B$, $AB = o$라 하자. 수반을 취하면 $BA = o$이므로 $(A + B)^2 = A^2 + B^2 = (A - B)^2 = T^2$이다. $A + B$는 양의 작용소이므로 (1)에 의해 $A + B = |T|$이고, $A$와 $B$가 정해진다.

**(6).** $|T| = V^*T$는 콤팩트 작용소의 (3)에 의해 콤팩트이다. $s \in \Lambda$이고 $|T|u = su$, $u \ne 0_{H_1}$이면 $s\lVert u \rVert^2 = \langle |T|u, u \rangle \ge 0$이므로 $s > 0$이다. [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]의 (3)에 의해 $|T| = \sum_{s \in \Lambda} sP_s$이고, $R$를 $VR$로 보내는 것은 유계 작용소이므로 첫 식이 나온다. 그 항목의 (6)의 (i)에 의해 $B$는 정규직교 집합이고 $|T|x = \sum_{u \in B} s(u)\langle x, u \rangle u$이다. 여기에 $V$를 적용하면 둘째 식이다. $B$의 벡터는 $(\operatorname{Ker} T)^\perp$에 들고 거기서 $V^*V$는 항등이므로 $u, v \in B$이면 $\langle Vu, Vv \rangle = \langle V^*Vu, v \rangle = \langle u, v \rangle$이다.

**(7).** 첫 문장은 행렬 $\sqrt{A}$가 정하는 사상이 제곱이 $T_A$인 양의 작용소이므로 (1)의 유일성에서 나온다. 행렬의 극분해의 $R$는 그 항목의 (2)에 의해 양의 준정부호이고 $RR = A^TA$이며, $A^TA$가 정하는 사상은 $T_A^*T_A$이므로 같은 까닭으로 $R$가 정하는 사상은 $|T_A|$이다. $A = UR$이면 $U$와 $V$가 정하는 사상은 $|T_A|$의 상에서 같고, 유한차원이므로 그 상은 $(\operatorname{Ker} T_A)^\perp$이다.
:::

## 예시와 반례

:::example[행렬의 극분해]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (-2x_2, x_1)$이라 합시다. $T^*T(x_1, x_2) = (x_1, 4x_2)$이므로 $|T|(x_1, x_2) = (x_1, 2x_2)$이고, $V(x_1, x_2) = (-x_2, x_1)$입니다. 길이를 늘인 다음 $90$도 돌리는 것입니다. 특잇값은 $1$과 $2$입니다.
:::

:::example[양의 부분과 음의 부분]
$\mathbb{R}^2$에서 $T(x_1, x_2) = (x_2, x_1)$이면 $T^2 = i$이므로 $|T| = i$입니다. $T_+(x_1, x_2) = \frac{1}{2}(x_1 + x_2, x_1 + x_2)$이고 $T_-(x_1, x_2) = \frac{1}{2}(x_1 - x_2, x_2 - x_1)$입니다. 두 대각선으로의 직교사영이고 곱은 $o$입니다.
:::

:::counterexample[전사인 유니터리 사상으로 바꿀 수 없는 극분해]
$\ell^2(\mathbb{N})$의 오른쪽 밀기 $\mathsf{S}_+$는 $\mathsf{S}_+^*\mathsf{S}_+ = i$이므로 절댓값이 $i$이고 극분해의 $V$는 $\mathsf{S}_+$ 자신입니다. $\mathsf{S}_+ = W|\mathsf{S}_+|$이면 $W = \mathsf{S}_+$일 수밖에 없고, 이것은 전사가 아닙니다. 유한차원의 정사각행렬에서는 직교행렬이나 유니터리 행렬을 늘 고를 수 있는 것과 다릅니다.
:::

:::counterexample[양이 아닌 제곱근은 여럿이다]
$\mathbb{R}^2$에서 실수 $\theta$마다 $S_\theta(x_1, x_2) = (x_1\cos\theta + x_2\sin\theta,\ x_1\sin\theta - x_2\cos\theta)$는 자기수반이고 $S_\theta^2 = i$입니다. $i$의 자기수반인 제곱근은 무한히 많고, 그 가운데 양의 작용소는 $i$ 하나입니다.
:::

## 확인 질문

:::check[$T$가 양의 작용소이면 극분해의 $V$는 무엇인가?]
$|T| = T$이므로 $V$는 $\operatorname{Ker} T$에서 $0$이고 $\operatorname{Ran} T$의 폐포에서 항등입니다. 곧 $(\operatorname{Ker} T)^\perp$로의 직교사영입니다. $T = o$이면 $V = o$입니다.
:::

:::check[$|T|$와 $|T^*|$는 같은가?]
같지 않을 수 있습니다. 오른쪽 밀기에서는 $|\mathsf{S}_+| = i$이지만 $|\mathsf{S}_+^*|$은 $\sqrt{\mathsf{S}_+\mathsf{S}_+^*}$이고, 첫 좌표를 $0$으로 바꾸는 직교사영입니다. 둘이 같은 것은 정확히 $T^*T = TT^*$일 때, 곧 $H_1 = H_2$에서 $T$가 정규일 때입니다.
:::
