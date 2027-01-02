---
title: 밀기 작용소의 프레드홀름 지표
title_en: The Fredholm Index of Shift Operators
aliases: [밀기 작용소의 지표, 지표의 예, index of the unilateral shift, Fredholm index of shifts, polynomials in the shift]
kind: theorem
field: functional-analysis
msc: ["47A53", "47B37", "47B35"]
level: grad
summary: 수열공간의 오른쪽 밀기와 왼쪽 밀기의 거듭제곱으로 모든 정수를 지표로 얻는다. 밀기에서 스칼라를 뺀 작용소가 언제 프레드홀름인지 정하고, 오른쪽 밀기의 다항식의 지표가 단위원 안에 있는 근의 개수의 부호를 바꾼 것임을 증명한다. 따라서 오른쪽 밀기는 거리가 1 보다 가까운 가역 작용소를 갖지 않고, 콤팩트 작용소를 더해도 가역이 되지 않는다.
requires: [normed-space, lp-space-on-a-set, operators-on-sequence-spaces, space-of-bounded-operators, bounded-linear-operator, invertible-operators-and-neumann-series, compact-operator, fredholm-operator, well-orderably-separable-space, stability-of-the-fredholm-index, three-principles-of-banach-spaces, spectrum-examples]
proof: full
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "IsFredholm.comp_iff_left, comp_iff_right, index_comp (Analysis/Normed/Operator/Fredholm/Basic.lean:557, 564, 620)"
    checked: original
    note: "계산에 쓰는 합성 공식과, 셋 가운데 둘이 프레드홀름이면 나머지도 그렇다는 것에 해당하는 형식 진술이다."
  - ref: arcozzi-functional-analysis
    loc: "3.9.2 의 z 를 곱하는 작용소의 예 (pp.87–88), 3.9.3 의 Corollary 3.10 바로 앞의 문단 (p.89), Proposition 6.1 과 그 앞의 계산 (p.141)"
    checked: original
    note: "ℓ²(ℕ) 의 뒤로 밀기가 전사이고 핵이 0 이 아니라는 것과, 뒤로 밀기의 고윳값과 스펙트럼이다. (1)과, (3)에서 |a| 가 1 보다 작은 경우와 큰 경우의 계산과 겹친다. pp.87–88 은 단위원판의 정칙함수의 공간에서 z 를 곱하는 작용소의 스펙트럼을 |λ| < 1 과 |λ| = 1 로 갈라 상이 조밀한지를 정하고, (2)의 (iii)과 겹친다. 이 항목은 ℓᵖ(ℕ) 에서 두 밀기를 함께 다루고, 스펙트럼 대신 핵의 차원과 상의 여차원을 센다."
  - ref: waterstraat-fredholm-operators
    loc: "1.3절의 본질 스펙트럼의 정의 (p.18)"
    checked: original
    note: "λ 를 뺀 작용소가 프레드홀름이 아닌 λ 전체를 본질 스펙트럼이라 부른다. '스펙트럼과 프레드홀름이 아닌 곳은 다르다'가 세는 집합이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$는 [[normed-space|노름공간]], $\ell^p(\mathbb{N})$은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], 오른쪽 밀기 $\mathsf{S}_{+}$와 왼쪽 밀기 $\mathsf{S}_{-}$는 [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]], $\mathscr{L}(X)$와 거듭제곱은 [[space-of-bounded-operators|유계 작용소의 공간]], 작용소 노름은 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 가역은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]], 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 프레드홀름 작용소와 지표 $\operatorname{ind}$는 [[fredholm-operator|프레드홀름 작용소와 프레드홀름 지표]]의 것이다.

$1 \le p < \infty$이고 $X = \ell^p(\mathbb{N})$이라 하자. $X$는 가분 바나흐 공간이므로 아래에 다른 가정은 없다. $X$의 항등함수를 $i$로 쓴다. 다음이 성립한다.

1. (모든 정수) $0$ 이상인 모든 정수 $k$에서 $\mathsf{S}_{+}^k$와 $\mathsf{S}_{-}^k$는 프레드홀름이고
   $$
   \operatorname{ind}(\mathsf{S}_{+}^k) = -k, \qquad \operatorname{ind}(\mathsf{S}_{-}^k) = k
   $$
   이다. 따라서 모든 정수는 $X$ 위의 어떤 프레드홀름 작용소의 지표이다.
2. (오른쪽 밀기에서 스칼라를 뺀 것) $a \in \mathbb{K}$라 하자.
   - (i) $|a| > 1$이면 $\mathsf{S}_{+} - a\,i$는 가역이고 지표는 $0$이다.
   - (ii) $|a| < 1$이면 $\mathsf{S}_{+} - a\,i$는 단사이고 상의 여차원이 $1$인 프레드홀름 작용소이며 지표는 $-1$이다.
   - (iii) $|a| = 1$이면 $\mathsf{S}_{+} - a\,i$는 단사이지만 상이 닫혀 있지 않고, 프레드홀름이 아니다.
3. (왼쪽 밀기에서 스칼라를 뺀 것) $a \in \mathbb{K}$라 하자. $|a| > 1$이면 $\mathsf{S}_{-} - a\,i$는 가역이다. $|a| < 1$이면 전사이고 핵이 $1$차원인 프레드홀름 작용소이며 지표는 $1$이다. $|a| = 1$이면 프레드홀름이 아니다.
4. (오른쪽 밀기의 다항식) $d \ge 0$이 정수이고 $\alpha, c_1, \dots, c_d \in \mathbb{K}$, $\alpha \ne 0$이라 하자. $q(z) = \alpha(z - c_1) \cdots (z - c_d)$에 대하여
   $$
   \begin{aligned}
   &q(\mathsf{S}_{+}) = \alpha\,(\mathsf{S}_{+} - c_1 i) \\
   &\qquad \cdots (\mathsf{S}_{+} - c_d i)
   \end{aligned}
   $$
   라 한다($d = 0$이면 $\alpha\,i$이다). $q(\mathsf{S}_{+})$가 프레드홀름인 것은 정확히 모든 $j$에서 $|c_j| \ne 1$일 때이고, 이때 $\operatorname{ind}(q(\mathsf{S}_{+}))$은 $|c_j| < 1$인 $j$의 개수의 부호를 바꾼 것이다. 같은 값이 여러 번 나오면 나온 만큼 센다.
5. (가역인 작용소와의 거리)
   - (i) $R \in \mathscr{L}(X)$이고 $\lVert R \rVert_{\mathrm{op}} < 1$이거나 $R$가 콤팩트 작용소이면, $\mathsf{S}_{+} + R$는 프레드홀름이고 지표가 $-1$이다. 따라서 가역이 아니다.
   - (ii) 가역인 모든 $A \in \mathscr{L}(X)$에서 $\lVert \mathsf{S}_{+} - A \rVert_{\mathrm{op}} \ge 1$이고, 이 수들의 하한은 $1$이다.
:::

:::english
The scalars $\mathbb{K}$, the spaces $\ell^p(\mathbb{N})$, the right shift $\mathsf{S}_{+}$ and the left shift $\mathsf{S}_{-}$, $\mathscr{L}(X)$ and powers, the operator norm, invertibility, compact operators, and Fredholm operators with their index $\operatorname{ind}$ are as in the corresponding entries.

Let $1 \le p < \infty$ and $X = \ell^p(\mathbb{N})$. Since $X$ is a separable Banach space, nothing further is assumed below. We write $i$ for the identity of $X$. The following hold.

1. (Every integer) For every integer $k \ge 0$, $\mathsf{S}_{+}^k$ and $\mathsf{S}_{-}^k$ are Fredholm and
   $$
   \operatorname{ind}(\mathsf{S}_{+}^k) = -k, \qquad \operatorname{ind}(\mathsf{S}_{-}^k) = k.
   $$
   Hence every integer is the index of some Fredholm operator on $X$.
2. (The right shift minus a scalar) Let $a \in \mathbb{K}$.
   - (i) If $|a| > 1$, then $\mathsf{S}_{+} - a\,i$ is invertible and its index is $0$.
   - (ii) If $|a| < 1$, then $\mathsf{S}_{+} - a\,i$ is an injective Fredholm operator whose range has codimension $1$, and its index is $-1$.
   - (iii) If $|a| = 1$, then $\mathsf{S}_{+} - a\,i$ is injective, but its range is not closed and it is not Fredholm.
3. (The left shift minus a scalar) Let $a \in \mathbb{K}$. If $|a| > 1$, then $\mathsf{S}_{-} - a\,i$ is invertible. If $|a| < 1$, it is a surjective Fredholm operator with one-dimensional kernel, and its index is $1$. If $|a| = 1$, it is not Fredholm.
4. (Polynomials in the right shift) Let $d \ge 0$ be an integer and $\alpha, c_1, \dots, c_d \in \mathbb{K}$ with $\alpha \ne 0$. For $q(z) = \alpha(z - c_1) \cdots (z - c_d)$ put
   $$
   \begin{aligned}
   &q(\mathsf{S}_{+}) = \alpha\,(\mathsf{S}_{+} - c_1 i) \\
   &\qquad \cdots (\mathsf{S}_{+} - c_d i)
   \end{aligned}
   $$
   (this is $\alpha\,i$ if $d = 0$). Then $q(\mathsf{S}_{+})$ is Fredholm if and only if $|c_j| \ne 1$ for all $j$, and in that case $\operatorname{ind}(q(\mathsf{S}_{+}))$ is the negative of the number of $j$ with $|c_j| < 1$. A value that occurs several times is counted as often as it occurs.
5. (Distance to the invertible operators)
   - (i) If $R \in \mathscr{L}(X)$ and either $\lVert R \rVert_{\mathrm{op}} < 1$ or $R$ is a compact operator, then $\mathsf{S}_{+} + R$ is Fredholm with index $-1$. Hence it is not invertible.
   - (ii) For every invertible $A \in \mathscr{L}(X)$ we have $\lVert \mathsf{S}_{+} - A \rVert_{\mathrm{op}} \ge 1$, and the infimum of these numbers is $1$.
:::

## 직관

오른쪽 밀기는 벡터를 하나도 잃지 않지만 첫 자리를 비웁니다. 핵은 $0$이고 상은 한 차원만큼 모자라므로 지표가 $-1$입니다. 왼쪽 밀기는 거꾸로 첫 좌표를 잊고 모든 벡터를 만들어 내므로 지표가 $1$입니다. 유한차원 공간에서 자기 자신으로 가는 작용소의 지표는 늘 $0$이므로, 이 두 작용소는 무한차원에서만 생기는 일을 보여 줍니다.

스칼라를 뺀 $\mathsf{S}_{+} - a\,i$의 지표는 $|a|$에 따라 정해집니다. $|a|$가 $1$보다 작은 동안에는 $a$를 움직여도 지표가 변하지 않고, $|a|$가 $1$보다 큰 동안에도 그렇습니다. 지표가 다른 두 영역 사이를 지나가려면 프레드홀름이 아닌 곳을 지나야 하고, 그곳이 단위원입니다.

(4)는 이 계산을 곱한 것입니다. 단위원 안의 근 하나마다 지표가 $1$씩 줄어듭니다. 복소수에서는 $0$이 아닌 모든 다항식이 일차식의 곱이므로 (4)가 모든 다항식에 쓰입니다. 단위원 위에 근이 없을 때 안에 있는 근의 개수는, $z$가 단위원을 한 바퀴 돌 때 $q(z)$가 원점을 도는 횟수이기도 합니다. 그것을 적분으로 적은 것이 [[argument-principle-on-circles|원 위의 편각 원리]]입니다. 작용소의 핵과 여차원을 세는 일이 평면의 곡선이 도는 횟수를 세는 일과 만나는 자리입니다.

(5)는 지표의 쓸모를 보여 줍니다. 오른쪽 밀기를 조금 고치거나 콤팩트 작용소를 더해서 가역으로 만들 수 있는지는 직접 따지기 어렵지만, 지표가 $0$이 아니라는 것 하나로 답이 나옵니다.

## 증명

:::idea
$|a| < 1$이면 $\mathsf{S}_{+} - a\,i = (i - a\mathsf{S}_{-})\mathsf{S}_{+}$이고 $\mathsf{S}_{-} - a\,i = \mathsf{S}_{-}(i - a\mathsf{S}_{+})$이며 괄호 안은 가역이다. $|a| = 1$이면 거의 고유벡터인 유한 수열을 만든다. 나머지는 합성 공식과 안정성이다.
:::

:::hint
$\mathsf{S}_{-}\mathsf{S}_{+} = i$를 써서 $\mathsf{S}_{+} - a\,i$를 두 작용소의 합성으로 나타내라.
:::

:::hint
$|a| = 1$일 때 $n \le N$에서 $x(n) = a^{-n}$이고 그 뒤는 $0$인 벡터를 $\mathsf{S}_{+} - a\,i$로 보내면 $0$이 아닌 좌표가 몇 개 남는가?
:::

:::hint
(4)의 "프레드홀름이면 $|c_j| \ne 1$"에는 서로 교환하는 작용소의 곱이 프레드홀름이면 인수도 프레드홀름이라는 것을 쓴다.
:::

:::proof
[[well-orderably-separable-space|정렬 가분 공간]]의 (1)의 (i)에 의해 $X$는 정렬 가분이다.

**(1).** 밀기 작용소의 (6)의 (iii)에 의해 $\mathsf{S}_{+}$는 단사이고 상은 $\{x \in X : x(1) = 0\}$이다. 이것은 닫힌집합이고, $x + \operatorname{Ran} \mathsf{S}_{+}$를 $x(1)$로 보내는 사상 $X/\operatorname{Ran} \mathsf{S}_{+} \to \mathbb{K}$는 동형사상이므로 여차원은 $1$이다. 따라서 $\operatorname{ind}(\mathsf{S}_{+}) = -1$이다. $\mathsf{S}_{-}$는 전사이고 핵은 $e_1$이 생성하는 $1$차원 공간이므로 $\operatorname{ind}(\mathsf{S}_{-}) = 1$이다. $k = 0$이면 두 작용소는 $i$이고 지표는 $0$이다. [[stability-of-the-fredholm-index|프레드홀름 지표의 안정성]]의 (1)의 (i)에서 $k$에 대한 귀납법으로 나머지가 나온다.

**(2).** (i) $\lVert \mathsf{S}_{+} \rVert_{\mathrm{op}} = 1 < |a|$이므로 가역인 작용소와 노이만 급수의 (4)의 (ii)에 의해 $a\,i - \mathsf{S}_{+}$는 가역이다. 가역인 작용소의 지표는 $0$이다.

(ii) $\lVert a\mathsf{S}_{-} \rVert_{\mathrm{op}} = |a| < 1$이므로 $W = i - a\mathsf{S}_{-}$는 가역이다. $\mathsf{S}_{-}\mathsf{S}_{+} = i$이므로 $W\mathsf{S}_{+} = \mathsf{S}_{+} - a\,i$이다. $W$는 전단사이고 $W$와 $W^{-1}$이 연속이므로 $\mathsf{S}_{+} - a\,i$는 단사이고, 그 상 $W(\operatorname{Ran} \mathsf{S}_{+})$는 닫힌집합이며 여차원은 $\operatorname{Ran} \mathsf{S}_{+}$의 여차원 $1$과 같다.

(iii) 밀기 작용소의 (7)에 의해 $\mathsf{S}_{+}$에는 고윳값이 없으므로 $\mathsf{S}_{+} - a\,i$는 단사이다. 자연수 $N$에 대하여 $n \le N$이면 $x_N(n) = a^{-n}$, $n > N$이면 $x_N(n) = 0$이라 하자. $y = (\mathsf{S}_{+} - a\,i)x_N$의 좌표는
$$
\begin{aligned}
y(1) &= -a \cdot a^{-1} = -1, \\
y(n) &= a^{-(n-1)} - a \cdot a^{-n} \\
&= 0 \quad (2 \le n \le N), \\
y(N + 1) &= a^{-N}
\end{aligned}
$$
이고 나머지는 $0$이다. $|a| = 1$이므로 $\lVert x_N \rVert_{\ell^p} = N^{1/p}$이고 $\lVert y \rVert_{\ell^p} = 2^{1/p}$이다. $N$은 아무 자연수이므로 $\mathsf{S}_{+} - a\,i$는 아래에서 어림되지 않는다. [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (4)의 (ii)에 의해 그 상은 닫힌집합이 아니다.

**(3).** $|a| > 1$이면 (2)의 (i)에서처럼 $\lVert \mathsf{S}_{-} \rVert_{\mathrm{op}} = 1$에서 나온다. 모든 $a$에서 $W' = i - a\mathsf{S}_{+}$라 하면 $\mathsf{S}_{-}W' = \mathsf{S}_{-} - a\,i$이다. $|a| < 1$이면 $W'$은 가역이므로 $\mathsf{S}_{-} - a\,i$는 전사이고 핵은 $W'^{-1}(\operatorname{Ker} \mathsf{S}_{-})$로 $1$차원이다. $|a| = 1$이라 하자. $W' = -a(\mathsf{S}_{+} - a^{-1}i)$이고 $|a^{-1}| = 1$이므로 (2)의 (iii)에 의해 $W'$은 프레드홀름이 아니다. $\mathsf{S}_{-}$는 프레드홀름이므로, $\mathsf{S}_{-} - a\,i = \mathsf{S}_{-}W'$이 프레드홀름이면 지표의 안정성의 (1)의 (ii)에 의해 $W'$도 프레드홀름이 되어 모순이다.

**(4).** $\mathsf{S}_{+} - c_j i$들은 서로 교환한다. 모든 $j$에서 $|c_j| \ne 1$이면 (2)의 (i)과 (ii)에 의해 각 인수는 프레드홀름이고, $\alpha\,i$는 가역이므로 지표가 $0$이다. 지표의 안정성의 (1)의 (i)에 의해 곱은 프레드홀름이고 지표는 인수의 지표의 합, 곧 $|c_j| < 1$인 $j$마다 $-1$을 더한 것이다. 거꾸로 $q(\mathsf{S}_{+})$가 프레드홀름이라 하고 $j$를 잡자. $\mathsf{S}_{+} - c_j i$와, $\alpha\,i$와 나머지 인수의 곱은 서로 교환하고 그 합성이 $q(\mathsf{S}_{+})$이다. 지표의 안정성의 (1)의 (iii)에 의해 $\mathsf{S}_{+} - c_j i$는 프레드홀름이고, (2)의 (iii)에 의해 $|c_j| \ne 1$이다.

**(5).** (i) $\mathsf{S}_{+}\mathsf{S}_{-}\mathsf{S}_{+} = \mathsf{S}_{+}$이고 $\lVert \mathsf{S}_{-} \rVert_{\mathrm{op}} = 1$이므로, $\lVert R \rVert_{\mathrm{op}} < 1$이면 지표의 안정성의 (2)를 $T = \mathsf{S}_{+}$, $S = \mathsf{S}_{-}$에 쓴다. $R$가 콤팩트 작용소이면 (3)을 쓴다. 가역인 작용소의 지표는 $0$이다.

(ii) $A$가 가역이고 $\lVert \mathsf{S}_{+} - A \rVert_{\mathrm{op}} < 1$이면 $R = A - \mathsf{S}_{+}$에 (i)을 써서 $A$가 가역이 아니라는 모순을 얻는다. $a > 1$이 실수이면 (2)의 (i)에 의해 $A = \mathsf{S}_{+} - a\,i$는 가역이고 $\lVert \mathsf{S}_{+} - A \rVert_{\mathrm{op}} = a$이므로 하한은 $1$이다.
:::

## 예시와 반례

:::example[근이 세 개인 다항식]
$q(z) = (z - \tfrac{1}{2})(z + \tfrac{1}{3})(z - 2)$이면 단위원 안의 근은 둘이므로 $q(\mathsf{S}_{+})$의 지표는 $-2$입니다. $q(\mathsf{S}_{+})$는 단사인 작용소의 합성이므로 단사이고, 상의 여차원은 $2$입니다. $q(z) = z^2 - 1$이면 근 $1$과 $-1$이 단위원 위에 있으므로 $\mathsf{S}_{+}^2 - i$는 프레드홀름이 아닙니다.
:::

:::example[핵과 여차원이 둘 다 $0$이 아닌 경우]
$\mathsf{S}_{+}\mathsf{S}_{-}$는 첫 좌표를 $0$으로 만드는 사영입니다. 핵과 여차원이 모두 $1$이고 지표는 $0$입니다. 합성 공식의 $-1 + 1$과 맞습니다. 순서를 바꾼 $\mathsf{S}_{-}\mathsf{S}_{+} = i$의 지표도 $0$입니다. 지표는 합성의 순서를 구별하지 못하지만 핵의 차원은 구별합니다.
:::

:::counterexample[스펙트럼과 프레드홀름이 아닌 곳은 다르다]
$\mathsf{S}_{+}$의 스펙트럼은 $|a| \le 1$인 수 전체입니다([[spectrum-examples|스펙트럼의 예]]). 그러나 $|a| < 1$이면 $\mathsf{S}_{+} - a\,i$는 가역이 아니어도 프레드홀름입니다. 스펙트럼 가운데 프레드홀름이 아닌 곳은 $|a| = 1$인 수뿐입니다. $\mathbb{K} = \mathbb{R}$이면 그것은 $1$과 $-1$ 두 개입니다.
:::

:::counterexample[실수에서는 모든 다항식이 일차식의 곱이 아니다]
$\mathbb{K} = \mathbb{R}$이면 $z^2 + 1$은 $\mathbb{R}$의 원소로 된 일차식의 곱이 아니므로 (4)를 쓸 수 없습니다. 실수의 공간만 보고 "단위원 위에 실수인 근이 없으니 $\mathsf{S}_{+}^2 + i$는 프레드홀름이다"라고 하면 틀립니다. 차례로 $1, 0, -1, 0, 1, 0, -1, \dots$이 나오는 수열을 $N$째 자리에서 자른 벡터의 노름은 $N$과 함께 얼마든지 커지지만, $\mathsf{S}_{+}^2 + i$로 보낸 상은 $0$이 아닌 좌표가 둘뿐이라 노름이 $2^{1/p}$입니다. 이 작용소는 단사이므로 상이 닫혀 있지 않습니다.
:::

## 확인 질문

:::check[$a = 0$이면 (2)와 (3)은 무엇을 말하는가?]
$\mathsf{S}_{+}$는 단사이고 여차원이 $1$, $\mathsf{S}_{-}$는 전사이고 핵이 $1$차원이라는 것입니다. 증명의 $W$와 $W'$은 항등함수가 됩니다.
:::

:::check[영다항식이면 (4)는 왜 빠지는가?]
$q = 0$이면 $q(\mathsf{S}_{+})$는 무한차원 공간의 영사상이므로 핵이 무한차원이고 프레드홀름이 아닙니다. 또 영다항식은 $\alpha \ne 0$인 일차식의 곱으로 적히지 않습니다.
:::
