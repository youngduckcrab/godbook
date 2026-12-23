---
title: 프레드홀름 양자택일
title_en: Fredholm Alternative
aliases: [프레드홀름 대안, 콤팩트 작용소의 스펙트럼, 리스–샤우데르 정리, Fredholm alternative, Riesz–Schauder theory]
kind: theorem
field: functional-analysis
msc: ["47A53", "47B07", "47A10", "45B05"]
level: undergrad
summary: 힐베르트 공간 위의 콤팩트 작용소 K와 0이 아닌 스칼라 λ에 대하여 λ − K가 단사인 것, 전사인 것, 가역인 것이 서로 같음을 증명한다. 0이 아닌 스펙트럼의 원소는 고윳값이고, 방정식이 풀릴 조건은 수반작용소의 핵과 직교한다는 것이며, 두 핵의 차원은 같다.
requires: [compact-operator, finite-rank-approximation-of-compact-operators, normed-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, hilbert-space-adjoint, orthogonal-decomposition-of-a-hilbert-space, invertible-operators-and-neumann-series, spectrum-of-an-operator, norms-on-finite-dimensional-spaces, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dimension-over-a-field, basis-over-a-field, span-and-independence-over-a-field, eigenvalue-over-a-field, operators-on-sequence-spaces, image-and-preimage]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.2.2 Fredholm Theorem and its consequences, Theorem 4.4 와 증명 (pp.96–98), Corollary 4.2 (p.98), Theorem 4.5 와 증명 (p.99); 4.1.2 Compact operators: generalities, Proposition 4.1 (p.95)"
    checked: original
    note: "출처는 가분 힐베르트 공간 위의 콤팩트 작용소에 대하여 진술한다. Corollary 4.2 는 I − T 가 가역이 아니면 x = Tx 인 0 이 아닌 x 가 있다는 것으로, (1)에서 λ = 1 이고 단사이면 가역이라는 방향이다. Theorem 4.4 는 어떤 이산집합 밖의 모든 z 에서 I − zT 가 가역이고, z 가 그 집합에 드는 것은 x = zTx 에 0 이 아닌 해가 있을 때라는 것으로 (6)과 같은 꼴이다. 그 증명은 유한 계수 작용소 F 를 써서 I − zT 를 'I−[finite rank operator]' 꼴의 작용소와 가역인 작용소의 곱으로 나누고, 앞의 것이 가역일 조건을 행렬식으로 쓴다. 이 항목의 증명은 곱으로 나누는 데까지 같고(두 인수의 순서는 반대이다), 행렬식 대신 유한차원 부분공간 위의 선형사상에서 단사와 전사가 같다는 것을 쓴다. Theorem 4.5 는 σ(T) 가 0 에서만 집적할 수 있다는 것과 0 이 아닌 고윳값의 고유공간이 유한차원이라는 것을 진술한다. 앞의 것은 이 항목에 없고 뒤의 것이 (4)의 앞부분이다. Proposition 4.1 은 무한차원 공간에서 0 이 스펙트럼에 든다는 것이고 (3)의 둘째 문장에 쓰인다."
  - ref: lebl-diffyqs
    loc: "4.1.4 Fredholm alternative, Theorem 4.1.2 와 그 뒤의 문단 (p.194); 5.1.3 Fredholm alternative, Theorem 5.1.3 (p.278)"
    checked: original
    note: "version 6.12 의 PDF 로 확인한 쪽수이다. 두 정리는 경곗값 문제에서 동차방정식에 0 이 아닌 해가 있거나 모든 연속함수에 대하여 해가 하나뿐이거나 가운데 하나가 성립한다는 것으로, (2)와 같은 꼴의 양자택일을 미분작용소에서 말한다. p.194 는 정사각행렬 A 와 (A − λI)x = b 에 대한 양자택일도 적는다. 이것은 유한차원에서 (2)가 말하는 것이다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 켤레 $\overline{\lambda}$는 [[normed-space|노름공간]]의 것이고, $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 수반작용소 $K^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]], 가역은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]], 스펙트럼 $\operatorname{Sp}(K)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]]의 것이다. $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_H$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 유한차원과 $\dim_{\mathbb{K}}$는 [[dimension-over-a-field|체 위의 차원]], 직교 여공간 $S^\perp$는 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. $K : H \to H$는 콤팩트 작용소이고 $\lambda \in \mathbb{K}$, $\lambda \ne 0$이다. $D = \lambda i_H - K$로 둔다. 그러면 $D^* = \overline{\lambda}\, i_H - K^*$이다.

1. (단사, 전사, 가역) 다음은 서로 같은 말이다.
   - (a) $D$는 단사이다.
   - (b) $D : H \to H$는 전사이다.
   - (c) $D$는 가역이다.
   - (d) $D^*$는 단사이다.
2. (**프레드홀름 양자택일**, Fredholm alternative) 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) 모든 $y \in H$에 대하여 $\lambda x - Kx = y$인 $x \in H$가 정확히 하나 있다.
   - (ii) $Kx = \lambda x$이고 $x \ne 0_H$인 $x \in H$가 있다.
3. (스펙트럼) $\operatorname{Sp}(K)$의 $0$이 아닌 원소는 모두 $K$의 고윳값이다. $H$가 무한차원이면 $\operatorname{Sp}(K)$는 $\{0\}$과 $K$의 $0$이 아닌 고윳값 전체의 집합의 합집합이다.
4. (핵의 차원) $\operatorname{Ker} D$와 $\operatorname{Ker} D^*$는 유한차원이고
   $$
   \dim_{\mathbb{K}} \operatorname{Ker} D = \dim_{\mathbb{K}} \operatorname{Ker} D^*
   $$
   이다.
5. (풀릴 조건) $\operatorname{Ran} D$는 $H$의 닫힌 부분공간이고 $\operatorname{Ran} D = (\operatorname{Ker} D^*)^\perp$이다. 곧 $y \in H$에 대하여 $\lambda x - Kx = y$인 $x$가 있는 것은 정확히, $K^*z = \overline{\lambda} z$인 모든 $z \in H$에서 $\langle y, z \rangle = 0$일 때이다. $x_0$이 그런 $x$ 가운데 하나이면 그런 $x$ 전체의 집합은 $\{x_0 + w : w \in \operatorname{Ker} D\}$이다.
6. (매개변수를 작용소 쪽에 둔 꼴) $\mu \in \mathbb{K}$라 하자. $\mu = 0$이어도 된다. $i_H - \mu K$가 가역인 것은 정확히 $x = \mu Kx$인 $x \in H$가 $0_H$뿐일 때이다.
:::

:::english
The convention on scalars $\mathbb{K}$ and the conjugate $\overline{\lambda}$ are as in the entry on normed spaces, and $H$ is a Hilbert space over $\mathbb{K}$. Compact operators are as in the entry on compact operators, the adjoint operator $K^*$ is as in the entry on the Hilbert space adjoint, invertibility is as in the entry on invertible operators and Neumann series, and the spectrum $\operatorname{Sp}(K)$ is as in the entry on the spectrum of an operator. $\operatorname{Ker}$ and $\operatorname{Ran}$ are as in the entry on linear maps over a field, the identity function $i_H$ is as in the entry on matrices and linear maps over a field, eigenvalues and eigenvectors are as in the entry on eigenvalues over a field, finite-dimensionality and $\dim_{\mathbb{K}}$ are as in the entry on dimension over a field, and the orthogonal complement $S^\perp$ is as in the entry on orthogonal decomposition of a Hilbert space. $K : H \to H$ is a compact operator and $\lambda \in \mathbb{K}$, $\lambda \ne 0$. Put $D = \lambda i_H - K$. Then $D^* = \overline{\lambda}\, i_H - K^*$.

1. (Injective, surjective, invertible) The following are equivalent.
   - (a) $D$ is injective.
   - (b) $D : H \to H$ is surjective.
   - (c) $D$ is invertible.
   - (d) $D^*$ is injective.
2. (**Fredholm alternative**) Exactly one of the following two holds.
   - (i) For every $y \in H$ there is exactly one $x \in H$ with $\lambda x - Kx = y$.
   - (ii) There is $x \in H$ with $Kx = \lambda x$ and $x \ne 0_H$.
3. (Spectrum) Every nonzero element of $\operatorname{Sp}(K)$ is an eigenvalue of $K$. If $H$ is infinite-dimensional, then $\operatorname{Sp}(K)$ is the union of $\{0\}$ and the set of all nonzero eigenvalues of $K$.
4. (Dimensions of the kernels) $\operatorname{Ker} D$ and $\operatorname{Ker} D^*$ are finite-dimensional, and
   $$
   \dim_{\mathbb{K}} \operatorname{Ker} D = \dim_{\mathbb{K}} \operatorname{Ker} D^*.
   $$
5. (Condition for solvability) $\operatorname{Ran} D$ is a closed subspace of $H$ and $\operatorname{Ran} D = (\operatorname{Ker} D^*)^\perp$. That is, for $y \in H$ there is $x$ with $\lambda x - Kx = y$ exactly when $\langle y, z \rangle = 0$ for every $z \in H$ with $K^*z = \overline{\lambda} z$. If $x_0$ is one such $x$, then the set of all such $x$ is $\{x_0 + w : w \in \operatorname{Ker} D\}$.
6. (Form with the parameter on the operator) Let $\mu \in \mathbb{K}$. The case $\mu = 0$ is allowed. $i_H - \mu K$ is invertible exactly when the only $x \in H$ with $x = \mu Kx$ is $0_H$.
:::

## 직관

유한차원에서 정사각행렬 $A$의 방정식 $Ax = y$는 둘 가운데 하나입니다. 모든 $y$에서 해가 하나씩 있거나, $Ax = 0$에 $0$이 아닌 해가 있습니다. 무한차원에서는 이 양자택일이 깨질 수 있습니다. 오른쪽 밀기는 단사인데 전사가 아닙니다.

프레드홀름 양자택일은 방정식이 $\lambda x - Kx = y$이고 $K$가 콤팩트이면 유한차원의 양자택일이 그대로 돌아온다고 말합니다. 콤팩트 작용소는 유한 계수 작용소 $F$와 노름이 작은 작용소의 합입니다. $\lambda$에서 작은 쪽을 뺀 것은 노이만 급수로 뒤집을 수 있으므로, 그것을 걷어내면 항등함수에서 유한 계수 작용소 하나를 뺀 것만 남습니다. 그런 작용소가 항등함수와 다른 부분은 유한차원 부분공간 하나에서 모두 일어나고, 거기에서는 선형대수의 정리를 쓸 수 있습니다.

$\lambda \ne 0$은 이 걷어내기에 쓰입니다. $\lambda = 0$이면 뒤집을 수 있는 큰 부분이 없습니다.

방정식이 늘 풀리지는 않는 경우에도 (5)는 언제 풀리는지를 유한 개의 조건으로 말해 줍니다. $y$가 $\operatorname{Ker} D^*$의 기저의 벡터마다 직교하는지만 보면 됩니다. (4)는 그 조건의 개수가 해의 자유도와 같다고 말합니다.

## 증명

:::idea
$\lambda^{-1}K = F + R$로 나눈다. $F$는 유한 계수이고 $\lVert R \rVert_{\mathrm{op}} < 1$이다. $i_H - \lambda^{-1}K = (i_H - R)(i_H - G)$이고 $G = (i_H - R)^{-1}F$는 유한 계수이다. $i_H - G$에 관한 물음은 유한차원 공간 $\operatorname{Ran} G$ 위의 물음으로 옮겨진다. (4)는 $\operatorname{Ker} D$에서 $\operatorname{Ker} D^*$로 가는 유한 계수 작용소를 더해 (1)을 다시 쓴다.
:::

:::hint
$W = \operatorname{Ran} G$라 하자. $x - Gx = y$의 해를 $x = y + w$, $w \in W$로 두면 $w - Gw = Gy$가 된다. 이것은 $W$ 안의 방정식이다.
:::

:::hint
$\operatorname{Ran}(i_H - G)$가 닫혀 있다는 것은, $y$가 이 상에 드는 조건이 $Gy$가 $W$의 어떤 부분공간에 든다는 것임을 보이면 나온다.
:::

:::hint
(4)에서 $\dim_{\mathbb{K}} \operatorname{Ker} D \le \dim_{\mathbb{K}} \operatorname{Ker} D^*$이면 단사인 선형사상 $U_0 : \operatorname{Ker} D \to \operatorname{Ker} D^*$가 있다. $x$를 $Dx + U_0(\operatorname{proj}_{\operatorname{Ker} D} x)$로 보내는 작용소가 단사임을 보이라.
:::

:::proof
$i = i_H$로 줄여 쓴다. $D^* = \overline{\lambda}\, i - K^*$는 수반작용소의 (2)의 (iv)이다.

**준비 1. 유한 계수 작용소 $G$에 대한 $i - G$.** $G \in \mathscr{L}(H)$가 유한 계수 작용소이고 $W = \operatorname{Ran} G$라 하자. $W$는 유한차원이고 $w \in W$이면 $w - Gw \in W$이다. $B : W \to W$를 $Bw = w - Gw$로 둔다.

$y \in H$에 대하여 다음이 성립한다. 이것을 $(*)$라 하자.

- $y \in \operatorname{Ran}(i - G)$인 것은 정확히 $Gy \in \operatorname{Ran} B$일 때이다.

$y = x - Gx$이면 $Gy = Gx - G(Gx) = B(Gx)$이다. 거꾸로 $Gy = Bw$, $w \in W$이면 $x = y + w$에서 $x - Gx = y - Gy + Bw = y$이다.

$B$가 단사인 것, 전사인 것은 같은 말이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)). 또 $\operatorname{Ker}(i - G) = \operatorname{Ker} B$이다. $x = Gx$이면 $x \in W$이기 때문이다. 이제 다음 셋이 같은 말임을 보인다.

- $i - G$는 단사이다.
- $i - G$는 전사이다.
- $i - G$는 가역이다.

$i - G$가 단사이면 $B$가 단사이고, 따라서 $B$는 전사이며, $(*)$에 의해 $i - G$는 전사이다. $i - G$가 전사이면 $w \in W$에 대하여 $x - Gx = w$인 $x \in H$가 있고 $x = w + Gx \in W$이므로 $w = Bx$이다. 곧 $B$는 전사이고, 따라서 단사이며, $i - G$도 단사이다. 이 두 경우에 $i - G$는 전단사이고, 위에서 보았듯이 그 역함수는 $y$를 $y + B^{-1}(Gy)$로 보낸다. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 $B^{-1} : W \to W$는 유계 작용소이므로 이 역함수도 유계 작용소이다. 따라서 $i - G$는 가역이다. 가역이면 단사이고 전사이다.

끝으로 $\operatorname{Ran}(i - G)$는 $H$의 닫힌집합이다. $\operatorname{Ran} B$는 유한차원이므로 유한차원 공간의 노름의 (3)에 의해 $H$의 닫힌집합이고, $(*)$에 의해 $\operatorname{Ran}(i - G)$는 연속인 $G$에 의한 그 [[image-and-preimage|역상]]이기 때문이다.

**준비 2. $D$를 나누기.** $\lambda \ne 0$이므로 $\lambda^{-1}K$는 콤팩트 작용소이고, [[finite-rank-approximation-of-compact-operators|콤팩트 작용소의 유한 계수 어림]]의 (2)에 의해 $R = \lambda^{-1}K - F$의 노름이 $1$보다 작은 유한 계수 작용소 $F$가 있다. $H$는 바나흐 공간이므로 가역인 작용소와 노이만 급수의 (3)의 (ii)에 의해 $i - R$는 가역이다. $G = (i - R)^{-1}F$로 두면 콤팩트 작용소의 (6)에 의해 $G$는 유한 계수 작용소이고
$$
\begin{aligned}
D &= \lambda(i - R - F) \\
&= \lambda(i - R)(i - G)
\end{aligned}
$$
이다. $Q = \lambda(i - R)$는 가역이고 $D = Q(i - G)$이다.

**(1).** $Q$가 전단사이고 가역이므로, $D$가 단사, 전사, 가역인 것은 각각 $i - G$가 그러한 것과 같다. 준비 1에 의해 (a), (b), (c)는 같은 말이다. 콤팩트 작용소의 유한 계수 어림의 (4)에 의해 $K^*$는 콤팩트이고 $\overline{\lambda} \ne 0$이다. 그래서 방금 보인 것을 $K^*$와 $\overline{\lambda}$에 쓰면 $D^*$가 단사인 것은 $D^*$가 가역인 것과 같다. 가역인 작용소와 노이만 급수의 (2)의 (iii)에 의해 이것은 (c)와 같다.

**(2).** (i)은 $D$가 전단사라는 말이고, (ii)는 $D$가 단사가 아니라는 말이다. (1)에 의해 $D$가 단사이면 (i)만 성립하고, 단사가 아니면 (ii)만 성립한다.

**(3).** $\lambda \in \operatorname{Sp}(K)$이고 $\lambda \ne 0$이면 $D$가 가역이 아니므로 (1)에 의해 단사가 아니고, $\lambda$는 고윳값이다. 고윳값은 모두 스펙트럼에 들고, $H$가 무한차원이면 콤팩트 작용소의 (7)에 의해 $0 \in \operatorname{Sp}(K)$이다.

**(5).** $D = Q(i - G)$이므로 $\operatorname{Ran} D$는 $Q$에 의한 $\operatorname{Ran}(i - G)$의 상이고, 이것은 연속인 $Q^{-1}$에 의한 $\operatorname{Ran}(i - G)$의 역상이다. 준비 1에 의해 $\operatorname{Ran} D$는 닫힌집합이다. 수반작용소의 (4)의 (ii)에 의해 $\operatorname{Ran} D$의 폐포는 $(\operatorname{Ker} D^*)^\perp$이므로 등식을 얻는다. 둘째 문장은 이것을 풀어 쓴 것이다. $Dx_0 = y$이면 $Dx = y$인 것은 정확히 $D(x - x_0) = 0_H$일 때이다.

**(4).** 앞에서 보인 (5)를 쓴다. $N = \operatorname{Ker} D$, $N_* = \operatorname{Ker} D^*$라 하자. $K$와 $K^*$가 콤팩트이므로 콤팩트 작용소의 (8)에 의해 둘 다 유한차원이다. $m = \dim_{\mathbb{K}} N$, $n = \dim_{\mathbb{K}} N_*$라 하자. 먼저 $m \le n$이면 $m = n$임을 보인다.

$u_1, \dots, u_m$을 $N$의 기저, $v_1, \dots, v_n$을 $N_*$의 기저라 하자. 좌표를 써서 $U_0\bigl(\sum_{k=1}^{m} \alpha_k u_k\bigr) = \sum_{k=1}^{m} \alpha_k v_k$로 정한 $U_0 : N \to N_*$는 선형사상이고, $v_1, \dots, v_m$이 일차독립이므로 단사이다. $P = \operatorname{proj}_N$이라 하고 $Ux = U_0(Px)$로 둔다. $N$이 유한차원이므로 $U_0$은 유계 작용소이고 $U \in \mathscr{L}(H)$는 유한 계수 작용소이다. 따라서 $K - U$는 콤팩트 작용소이고
$$
\begin{aligned}
D' &= D + U \\
&= \lambda i - (K - U)
\end{aligned}
$$
에 (1)을 쓸 수 있다.

$D'$은 단사이다. $D'x = 0_H$이면 $Dx = -Ux$이다. 왼쪽은 (5)에 의해 $N_*^\perp$에 들고 오른쪽은 $N_*$에 드므로 둘 다 $0_H$이다. $Dx = 0_H$에서 $x \in N$이고 $Px = x$이다. $U_0 x = Ux = 0_H$이고 $U_0$이 단사이므로 $x = 0_H$이다.

(1)에 의해 $D'$은 전사이다. $z \in N_*$이면 $z = Dx + Ux$인 $x \in H$가 있다. $z - Ux = Dx$는 $N_*$와 $N_*^\perp$에 모두 들므로 $0_H$이고, $z = U_0(Px)$이다. 따라서 $U_0$은 전사이고 $U_0 : N \to N_*$는 동형사상이므로 $m = n$이다.

$n \le m$이면 $K^*$와 $\overline{\lambda}$에 같은 논법을 쓴다. $(D^*)^* = D$이므로 $N$과 $N_*$의 자리가 바뀐 것이고, 역시 $m = n$이다.

**(6).** $\mu K$는 콤팩트 작용소이다. (1)을 작용소 $\mu K$와 스칼라 $1$에 쓰면 $i - \mu K$가 가역인 것은 단사인 것과 같다.
:::

## 예시와 반례

:::example[유한차원의 연립방정식]
$\mathbb{R}^2$에서 $K(x_1, x_2) = (x_1 + x_2,\ x_2)$이고 $\lambda = 1$이라 합시다. $x - Kx = (-x_2,\ 0)$입니다. $\operatorname{Ker} D$는 $(1, 0)$의 스칼라배 전체입니다. $K^*(y_1, y_2) = (y_1,\ y_1 + y_2)$이므로 $D^*y = (0,\ -y_1)$이고 $\operatorname{Ker} D^*$는 $(0, 1)$의 스칼라배 전체입니다. 두 핵은 다른 직선이지만 차원은 같습니다. (5)에 의해 $x - Kx = y$가 풀리는 것은 $y_2 = 0$일 때이고, 그때 해는 $x_2 = -y_1$이고 $x_1$은 아무 수입니다.
:::

:::example[유한 계수 작용소 하나를 뺀 방정식]
$u, v \in H$이고 $Kx = \langle x, u \rangle v$라 합시다. $x - Kx = y$를 풀면 $\langle v, u \rangle \ne 1$일 때 해가 하나 있고
$$
x = y + \frac{\langle y, u \rangle}{1 - \langle v, u \rangle}\, v
$$
입니다. $\langle v, u \rangle = 1$이면 $\operatorname{Ker}(i_H - K)$는 $v$의 스칼라배 전체이고, $K^*z = \langle z, v \rangle u$이므로 $\operatorname{Ker}(i_H - K^*)$는 $u$의 스칼라배 전체입니다. 이때 방정식이 풀리는 것은 정확히 $\langle y, u \rangle = 0$일 때이고, 해는 $y$에 $v$의 스칼라배를 더한 것입니다.
:::

:::counterexample[스칼라가 0 일 때]
$\ell^2(\mathbb{N})$에서 $a(n) = \frac{1}{n}$이고 $K = \mathsf{M}_a$라 합시다. $K$는 [[compact-operator|콤팩트 작용소]]입니다. $\lambda = 0$으로 두면 $D = -K$는 단사이지만 전사가 아닙니다. $b(n) = \frac{1}{n}$인 $b \in \ell^2(\mathbb{N})$에 대하여 $Kx = b$이면 모든 $n$에서 $x(n) = 1$이어야 하는데 이 함수는 $\ell^2(\mathbb{N})$에 들지 않습니다. 상은 모든 $e_n$을 포함해 조밀하고 전체가 아니므로 닫혀 있지도 않습니다. (1)과 (5)에서 $\lambda \ne 0$을 뺄 수 없습니다.
:::

:::counterexample[콤팩트가 아닌 작용소]
$\ell^2(\mathbb{N})$에서 $K = i - \mathsf{S}_{+}$이고 $\lambda = 1$이라 합시다. $i$는 항등함수이고 $\mathsf{S}_{+}$는 [[operators-on-sequence-spaces|오른쪽 밀기]]입니다. $D = \mathsf{S}_{+}$는 단사이고 전사가 아닙니다. $\operatorname{Ker} D = \{0\}$이고 $\operatorname{Ker} D^* = \operatorname{Ker} \mathsf{S}_{-}$는 $1$차원이므로 (4)의 등식도 깨집니다. 정리에 의해 $K$는 콤팩트 작용소가 아닙니다.
:::

## 확인 질문

:::check[$H = \{0_H\}$일 때 정리는 무엇을 말하는가?]
$K = o$이고 $D = o$는 $\{0_H\}$에서 전단사이므로 가역입니다. (2)에서는 (i)이 성립하고 (ii)는 성립하지 않습니다. $\operatorname{Sp}(K) = \emptyset$이고 두 핵의 차원은 $0$입니다.
:::

:::check[$K$가 콤팩트이고 $K$에 고윳값이 없으며 $H$가 무한차원이면 $\operatorname{Sp}(K)$는 무엇인가?]
$\{0\}$입니다. (3)에 의해 $0$이 아닌 원소는 고윳값이어야 하는데 고윳값이 없고, $H$가 무한차원이므로 $0$은 스펙트럼에 듭니다.
:::

:::check[$\ell^2(\mathbb{N})$에서 $a(n) = \frac{1}{n}$이고 $K = \mathsf{M}_a$, $\lambda = 1$이면 $x - Kx = y$는 언제 풀리는가?]
좌표로 쓰면 $(1 - \frac{1}{n})x(n) = y(n)$입니다. $n = 1$에서 $y(1) = 0$이어야 합니다. $K^* = K$이고 $\operatorname{Ker}(i - K)$는 $e_1$의 스칼라배 전체이므로 (5)의 조건 $\langle y, e_1 \rangle = 0$과 같습니다. 이때 $n \ge 2$에서 $x(n) = \frac{n}{n-1}\, y(n)$이고 $|x(n)| \le 2|y(n)|$이므로 $x \in \ell^2(\mathbb{N})$이며, $x(1)$은 아무 수입니다.
:::
