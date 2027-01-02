---
title: 앳킨슨 정리
title_en: Atkinson's Theorem
aliases: [준역, 콤팩트 작용소를 법으로 한 역, Atkinson's theorem, quasi-inverse, parametrix]
kind: theorem
field: functional-analysis
msc: ["47A53", "47A55"]
level: grad
summary: 정렬 가분인 바나흐 공간 사이의 유계 작용소가 프레드홀름인 것은, 유한 계수 작용소만큼의 오차로 역 노릇을 하는 작용소가 있는 것과 같고, 콤팩트 작용소만큼의 오차로 역이 되는 것과도 같다. 왼쪽과 오른쪽의 역이 따로 있어도 된다. 프레드홀름 작용소에서는 오차가 핵과 상의 여공간으로의 사영인 역을 만들 수 있다.
requires: [normed-space, banach-space, well-orderably-separable-space, space-of-bounded-operators, compact-operator, fredholm-operator, complemented-subspace, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, quotient-module, dimension-over-a-field, three-principles-of-banach-spaces, internal-direct-sum-of-submodules, riesz-theory-of-compact-operators]
proof: full
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "isFredholm_tfae, isFredholm_iff_exists_isQuasiInverse, FredholmPackage.quasiInverse (Analysis/Normed/Operator/Fredholm/Basic.lean:350, 375, 208)"
    checked: original
    note: "프레드홀름인 것과 유한 계수의 오차로 역이 되는 작용소가 있는 것이 같다는 형식 진술과, 분해에서 그런 작용소를 만드는 정의이다. 준역이라는 이름은 거기의 quasi-inverse 를 옮긴 것이다. 그 진술의 오차는 유한 계수이고, 오차가 콤팩트 작용소인 (c)와 (d)는 이 강의의 리스 이론에서 얻는다."
  - ref: waterstraat-fredholm-operators
    loc: "Theorem 3.2.1 의 증명 (p.34)"
    checked: original
    note: "본질 스펙트럼이 작은 섭동에서 크게 늘지 않는다는 것을, 유계 작용소의 대수를 콤팩트 작용소의 아이디얼로 나눈 대수(칼킨 대수)로 옮겨 보인다. 이 대수에서 가역인 것을 작용소의 말로 쓴 것이 (2)의 (c)이다."
  - ref: arcozzi-functional-analysis
    loc: "6.1.1절의 밀기의 예 (p.136)"
    checked: original
    note: "ℓ²(ℕ) 의 두 밀기를 한쪽 순서로 합성하면 항등함수이고, 다른 순서로 합성하면 항등함수에서 첫 좌표의 사영을 뺀 것이라는 계산이다. '두 밀기는 서로의 준역이다'의 p = 2 인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], $\mathscr{L}(X, Y)$와 합성 $ST$는 [[space-of-bounded-operators|유계 작용소의 공간]], 콤팩트 작용소와 유한 계수 작용소는 [[compact-operator|콤팩트 작용소]], 프레드홀름 작용소와 지표 $\operatorname{ind}$는 [[fredholm-operator|프레드홀름 작용소와 프레드홀름 지표]], 유계 사영은 [[complemented-subspace|보완되는 부분공간]]의 것이다. 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 몫은 벡터공간의 [[quotient-module|몫]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

**준역.** $X$, $Y$가 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X, Y)$라 하자. $S \in \mathscr{L}(Y, X)$가 $T$의 **준역**(quasi-inverse)인 것은 정확히 $i_X - ST$와 $i_Y - TS$가 유한 계수 작용소일 때이다. 이때 $T$는 $S$의 준역이다.

다음이 성립한다.

1. (정확한 준역) $X$가 정렬 가분인 바나흐 공간이고 $Y$가 바나흐 공간이며 $T \in \mathscr{L}(X, Y)$가 프레드홀름이라 하자. 다음을 모두 만족하는 $S \in \mathscr{L}(Y, X)$가 있다.
   - (i) $TST = T$이고 $STS = S$이다.
   - (ii) $i_X - ST$는 상이 $\operatorname{Ker} T$인 유계 사영이고, $i_Y - TS$는 상의 차원이 $\dim_{\mathbb{K}} (Y/\operatorname{Ran} T)$이고 핵이 $\operatorname{Ran} T$인 유계 사영이다. 따라서 $S$는 $T$의 준역이다.
   - (iii) $S$는 프레드홀름이고 $\operatorname{ind}(S) = -\operatorname{ind}(T)$이다.
2. (**앳킨슨 정리**, Atkinson's theorem) $X$와 $Y$가 정렬 가분인 바나흐 공간이고 $T \in \mathscr{L}(X, Y)$라 하자. 다음은 서로 같은 말이다.
   - (a) $T$는 프레드홀름이다.
   - (b) $T$의 준역이 있다.
   - (c) $i_X - ST$와 $i_Y - TS$가 콤팩트 작용소인 $S \in \mathscr{L}(Y, X)$가 있다.
   - (d) $i_X - S_1T$가 콤팩트 작용소인 $S_1 \in \mathscr{L}(Y, X)$와, $i_Y - TS_2$가 콤팩트 작용소인 $S_2 \in \mathscr{L}(Y, X)$가 있다.
3. (두 역의 차이) (2)의 (d)의 $S_1$, $S_2$에 대하여 $S_1 - S_2$는 콤팩트 작용소이고, $S_1$과 $S_2$는 프레드홀름이다.
4. (가분인 경우) (1)의 $X$가, (2)와 (3)의 $X$와 $Y$가 가분 바나흐 공간이면 정렬 가분이라는 가정을 따로 두지 않아도 된다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, Banach spaces, well-orderable separability, $\mathscr{L}(X, Y)$ and composition $ST$, compact and finite-rank operators, Fredholm operators and the index $\operatorname{ind}$, bounded projections, kernels and ranges, the identity $i_X$, quotients of vector spaces, and dimension are as in the corresponding entries.

**Quasi-inverses.** Let $X$ and $Y$ be normed spaces over $\mathbb{K}$ and $T \in \mathscr{L}(X, Y)$. An operator $S \in \mathscr{L}(Y, X)$ is a **quasi-inverse** of $T$ if and only if $i_X - ST$ and $i_Y - TS$ are finite-rank operators. Then $T$ is a quasi-inverse of $S$.

The following hold.

1. (An exact quasi-inverse) Let $X$ be a well-orderably separable Banach space, $Y$ a Banach space, and $T \in \mathscr{L}(X, Y)$ Fredholm. There is $S \in \mathscr{L}(Y, X)$ with all of the following properties.
   - (i) $TST = T$ and $STS = S$.
   - (ii) $i_X - ST$ is a bounded projection with range $\operatorname{Ker} T$, and $i_Y - TS$ is a bounded projection whose range has dimension $\dim_{\mathbb{K}} (Y/\operatorname{Ran} T)$ and whose kernel is $\operatorname{Ran} T$. Hence $S$ is a quasi-inverse of $T$.
   - (iii) $S$ is Fredholm and $\operatorname{ind}(S) = -\operatorname{ind}(T)$.
2. (**Atkinson's theorem**) Let $X$ and $Y$ be well-orderably separable Banach spaces and $T \in \mathscr{L}(X, Y)$. The following are equivalent.
   - (a) $T$ is Fredholm.
   - (b) $T$ has a quasi-inverse.
   - (c) There is $S \in \mathscr{L}(Y, X)$ such that $i_X - ST$ and $i_Y - TS$ are compact operators.
   - (d) There are $S_1 \in \mathscr{L}(Y, X)$ such that $i_X - S_1T$ is a compact operator and $S_2 \in \mathscr{L}(Y, X)$ such that $i_Y - TS_2$ is a compact operator.
3. (The difference of the two inverses) For $S_1$, $S_2$ as in (2)(d), $S_1 - S_2$ is a compact operator, and $S_1$ and $S_2$ are Fredholm.
4. (The separable case) If $X$ in (1), and $X$ and $Y$ in (2) and (3), are separable Banach spaces, the assumption of well-orderable separability need not be made.
:::

## 직관

프레드홀름 작용소는 유한차원만큼만 흠이 있는 작용소입니다. 그렇다면 역도 유한차원만큼만 틀리게 만들 수 있습니다. 상에 든 벡터에서는 핵의 여공간 안에 있는 하나뿐인 해를 돌려주고, 상의 여공간에서는 $0$을 돌려주면 됩니다. 이 작용소와 $T$를 이어 합성하면 항등함수와 유한 계수 작용소만큼 다릅니다.

앳킨슨 정리의 내용은 거꾸로 가는 방향에 있습니다. 오차가 유한 계수가 아니라 콤팩트이기만 해도 $T$는 프레드홀름입니다. 이것은 판정법으로 쓰기 좋습니다. 방정식을 푸는 작용소를 정확히 만들지 못하더라도, 콤팩트한 오차로 푸는 작용소를 만들면 핵과 상의 여차원이 유한하다는 것을 얻습니다. 왼쪽에서 맞는 것과 오른쪽에서 맞는 것을 따로 만들어도 됩니다.

다르게 말하면 프레드홀름이라는 것은 콤팩트 작용소의 차이를 무시할 때 가역이라는 뜻입니다. 콤팩트 작용소는 그런 셈법에서 $0$ 노릇을 합니다.

## 증명

:::idea
(1)은 분해 $X = \operatorname{Ker} T + X_0$, $Y = \operatorname{Ran} T + Y_0$에서 $T$의 제한의 역을 쓴다. (2)에서 (d)이면 (a)인 것은 핵과 상을 $i_X - K_1$과 $i_Y - K_2$의 핵과 상에 견주어 얻는다.
:::

:::hint
$S_1T = i_X - K_1$이면 $\operatorname{Ker} T$는 어떤 작용소의 핵에 포함되는가?
:::

:::hint
$TS_2 = i_Y - K_2$이면 $\operatorname{Ran} T$는 $i_Y - K_2$의 상을 포함한다.
:::

:::proof
**(1).** 프레드홀름 작용소의 (5)의 $X_0$과 $Y_0$을 잡고, $T$를 제한한 전단사 $T_0 : X_0 \to \operatorname{Ran} T$를 생각한다. $T_0^{-1}$은 유계 작용소이다. 같은 (5)에 의해 $Y$는 정렬 가분인 바나흐 공간이고 $\operatorname{Ran} T$, $Y_0$의 내부 직합이며 두 부분공간은 닫힌집합이다. [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (7)에 의해 $y$를 그 $\operatorname{Ran} T$-성분으로 보내는 사상 $Q$는 $Y$의 유계 사영이다. $Q$를 $\operatorname{Ran} T$로의 사상으로 보고 $S = T_0^{-1}Q$라 하면 $S \in \mathscr{L}(Y, X)$이다.

$x \in X$를 $x = n + u$, $n \in \operatorname{Ker} T$, $u \in X_0$으로 쓰면 $Tx = T_0u$이고 $STx = u$이다. 따라서 $ST$는 $X_0$-성분을 주는 사상이고 $i_X - ST$는 $\operatorname{Ker} T$-성분을 주는 사상이다. 이것은 유계 작용소이고 제곱이 자신과 같으며 상은 $\operatorname{Ker} T$이다. $y \in Y$이면 $TSy = T_0T_0^{-1}Qy = Qy$이므로 $TS = Q$이고, $i_Y - TS$는 상이 $Y_0$이고 핵이 $\operatorname{Ran} T$인 유계 사영이다. $Y_0$의 차원은 $\dim_{\mathbb{K}} (Y/\operatorname{Ran} T)$이다. 이것이 (ii)이다. $TST = QT = T$이고 $STS = T_0^{-1}QQ = S$이므로 (i)이 성립한다.

$\operatorname{Ker} S = \operatorname{Ker} Q = Y_0$은 유한차원이다. $\operatorname{Ran} S = X_0$은 닫힌집합이고 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (5)에 의해 $X/X_0$은 $\operatorname{Ker} T$와 동형이다. 따라서 $S$는 프레드홀름이고
$$
\begin{aligned}
&\operatorname{ind}(S) = \dim_{\mathbb{K}} (Y/\operatorname{Ran} T) \\
&\qquad - \dim_{\mathbb{K}} \operatorname{Ker} T \\
&\quad = -\operatorname{ind}(T)
\end{aligned}
$$
이다.

**(2).** (a)이면 (b)인 것은 (1)이다. 유한 계수 작용소는 콤팩트 작용소이므로 (b)이면 (c)이고, $S_1 = S_2 = S$로 두면 (c)이면 (d)이다.

(d)라 하고 $K_1 = i_X - S_1T$, $K_2 = i_Y - TS_2$라 하자. $Tx = 0_Y$이면 $(i_X - K_1)x = S_1Tx = 0_X$이므로 $\operatorname{Ker} T \subseteq \operatorname{Ker}(i_X - K_1)$이다. 오른쪽은 콤팩트 작용소의 (8)에 의해 유한차원이므로 $\operatorname{Ker} T$는 유한차원이다. 또 $\operatorname{Ran}(i_Y - K_2) = \operatorname{Ran}(TS_2) \subseteq \operatorname{Ran} T$이다. $Y$가 정렬 가분인 바나흐 공간이므로 [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (6)에 의해 $Y/\operatorname{Ran}(i_Y - K_2)$는 유한차원이다. $y + \operatorname{Ran}(i_Y - K_2)$를 $y + \operatorname{Ran} T$로 보내는 사상은 잘 정해지고 전사이므로 $Y/\operatorname{Ran} T$도 유한차원이다. 프레드홀름 작용소의 (1)에 의해 $T$는 프레드홀름이다.

**(3).** $S_1T = i_X - K_1$이고 $TS_2 = i_Y - K_2$이므로 $S_1TS_2$를 두 가지로 셈하면
$$
S_1 - S_1K_2 = S_1TS_2 = S_2 - K_1S_2
$$
이다. 따라서 $S_1 - S_2 = S_1K_2 - K_1S_2$이고, 콤팩트 작용소의 (3)에 의해 콤팩트 작용소이다. 이제
$$
\begin{aligned}
&i_Y - TS_1 = K_2 - T(S_1 - S_2), \\
&i_X - S_2T = K_1 + (S_1 - S_2)T
\end{aligned}
$$
는 콤팩트 작용소이다. 따라서 $S_1$은 $i_X - S_1T$와 $i_Y - TS_1$이, $S_2$는 $i_X - S_2T$와 $i_Y - TS_2$가 모두 콤팩트 작용소이다. (2)의 (c)에서 $T$의 자리에 $S_1$을, $S$의 자리에 $T$를 놓으면 $S_1$은 프레드홀름이고, $S_2$도 그렇다.

**(4).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[두 밀기는 서로의 준역이다]
$1 \le p < \infty$이고 $\ell^p(\mathbb{N})$에서 두 밀기를 생각합시다. $i - \mathsf{S}_{-}\mathsf{S}_{+}$는 영사상이고 $i - \mathsf{S}_{+}\mathsf{S}_{-}$는 $x$를 $x(1)e_1$로 보내는 계수 $1$의 사영입니다. 여기서 $i$는 항등함수입니다. 두 작용소는 서로의 준역이고 (1)의 (i)도 만족합니다. 따라서 둘 다 프레드홀름이지만 어느 쪽도 가역이 아닙니다.
:::

:::example[곱셈 작용소]
$\ell^p(\mathbb{N})$($1 \le p < \infty$)에서 $a \in \ell^\infty(\mathbb{N})$이고, 실수 $c > 0$과 자연수 $m$이 있어 모든 $n > m$에서 $|a(n)| \ge c$라 합시다. $n > m$이면 $b(n) = a(n)^{-1}$, $n \le m$이면 $b(n) = 0$이라 하면 $i - \mathsf{M}_b\mathsf{M}_a$와 $i - \mathsf{M}_a\mathsf{M}_b$는 처음 $m$개의 좌표만 남기는 유한 계수 작용소입니다. 따라서 $\mathsf{M}_a$는 프레드홀름입니다. 핵과 상의 여차원은 모두 $a(n) = 0$인 $n$의 개수이므로 지표는 $0$입니다.
:::

:::counterexample[한쪽의 역만으로는 모자란다]
$X = \ell^2(\mathbb{N})$에서 $x$의 $n$번째 좌표를 $2n$번째 자리로 옮기고 홀수 번째 자리를 $0$으로 채우는 작용소를 $T$라 합시다. 짝수 번째 좌표만 차례로 읽는 작용소를 $S_1$이라 하면 $S_1T = i_X$이므로 왼쪽의 오차는 $0$입니다. 그러나 $\operatorname{Ran} T$의 여공간은 홀수 번째 $e_n$들을 모두 포함하여 무한차원이므로 $T$는 프레드홀름이 아닙니다. (d)에서 $S_1$과 $S_2$가 둘 다 있어야 합니다.
:::

## 확인 질문

:::check[$T$가 가역이면 (1)의 $S$는 무엇인가?]
$\operatorname{Ker} T = \{0_X\}$이고 $\operatorname{Ran} T = Y$이므로 $i_X - ST$와 $i_Y - TS$의 상은 영공간입니다. 따라서 $S = T^{-1}$입니다.
:::

:::check[$X$와 $Y$가 유한차원이면 영사상은 $T$의 준역인가?]
그렇습니다. $i_X$와 $i_Y$가 유한 계수 작용소이기 때문입니다. 유한차원 공간 사이에서는 $\mathscr{L}(Y, X)$의 모든 작용소가 $T$의 준역입니다. 준역은 하나로 정해지지 않을 수 있습니다.
:::
