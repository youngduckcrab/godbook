---
title: 프레드홀름 지표의 안정성
title_en: Stability of the Fredholm Index
aliases: [지표의 합성 공식, 지표의 안정성, 프레드홀름 작용소의 섭동, index of a product, stability of the index, perturbation of Fredholm operators]
kind: theorem
field: functional-analysis
msc: ["47A53", "47A55"]
level: grad
summary: 프레드홀름 작용소를 합성하면 지표는 더해지고, 세 작용소 가운데 둘이 프레드홀름이면 나머지도 그렇다. 작용소를 준역의 노름으로 정해지는 크기보다 작게 바꾸거나 콤팩트 작용소를 더해도 지표는 변하지 않으며, 작게 바꿀 때 핵의 차원과 상의 여차원은 늘지 않는다. 지표가 0 인 것은 가역인 작용소와 유한 계수 작용소의 합인 것과 같다.
requires: [normed-space, banach-space, well-orderably-separable-space, space-of-bounded-operators, bounded-linear-operator, compact-operator, fredholm-operator, atkinson-theorem, linear-maps-over-a-field, quotient-module, dimension-over-a-field, rank-nullity-over-a-field, second-and-third-isomorphism-theorems-for-modules, invertible-operators-and-neumann-series, connected-subsets-of-reals, connected-space, three-principles-of-banach-spaces, norms-on-finite-dimensional-spaces]
proof: full
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "IsFredholm.comp, comp_iff_left, comp_iff_right, index_comp (Analysis/Normed/Operator/Fredholm/Basic.lean:551, 557, 564, 620), isOpen_setOfPred_isFredholm, IsFredholm.eventually_nhds_index_eq (Analysis/Normed/Operator/Fredholm/Open.lean:85, 90)"
    checked: original
    note: "(1)의 (i)와 (ii), 그리고 충분히 가까운 작용소의 지표가 같다는 것에 해당하는 형식 진술이다. 거기서는 가까운 정도를 수로 적지 않는다. 이 항목은 준역의 노름으로 크기를 적고, 합성 공식에서 지표를 얻는다."
  - ref: waterstraat-fredholm-operators
    loc: "Theorem 1.2.17, Theorem 1.2.18 (p.15)"
    checked: original
    note: "작은 섭동에서 핵의 차원과 상의 여차원이 늘지 않고 지표가 같다는 것과, 콤팩트한 섭동에서 지표가 같다는 것의 진술이다. 출처는 닫힌 작용소에 대하여 적고 증명은 다른 책에 맡긴다."
  - ref: arcozzi-functional-analysis
    loc: "Theorem 6.1 (2)와 그 뒤의 예 (pp.136–137)"
    checked: original
    note: "교환하는 두 원소의 곱이 가역이면 둘 다 가역이라는 것이다. (1)의 (iii)은 가역을 프레드홀름으로 바꾼 것이다. 교환하지 않으면 안 된다는 것을 출처는 두 밀기로 보이고, 이 항목은 '합성만 프레드홀름인 경우'에서 짝수 번째 좌표를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], $\mathscr{L}(X, Y)$와 합성은 [[space-of-bounded-operators|유계 작용소의 공간]], 작용소 노름은 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 콤팩트 작용소와 유한 계수 작용소는 [[compact-operator|콤팩트 작용소]], 프레드홀름 작용소와 지표 $\operatorname{ind}$는 [[fredholm-operator|프레드홀름 작용소와 프레드홀름 지표]], 준역은 [[atkinson-theorem|앳킨슨 정리]]의 것이다. 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 몫은 벡터공간의 [[quotient-module|몫]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$X$, $Y$, $Z$가 $\mathbb{K}$ 위의 바나흐 공간이고 $X$가 정렬 가분이라 하자. 다음이 성립한다.

1. (합성) $T \in \mathscr{L}(X, Y)$이고 $S \in \mathscr{L}(Y, Z)$라 하자.
   - (i) $S$와 $T$가 프레드홀름이면 $ST$도 프레드홀름이고 $\operatorname{ind}(ST) = \operatorname{ind}(S) + \operatorname{ind}(T)$이다.
   - (ii) $Y$도 정렬 가분이라 하자. $ST$가 프레드홀름이고 $S$와 $T$ 가운데 하나가 프레드홀름이면 나머지 하나도 프레드홀름이다.
   - (iii) $X = Y = Z$이고 $ST = TS$이며 $ST$가 프레드홀름이면 $S$와 $T$는 둘 다 프레드홀름이다.
2. (작은 섭동) $T \in \mathscr{L}(X, Y)$가 프레드홀름이고 $S \in \mathscr{L}(Y, X)$가 $TST = T$를 만족하며, $R \in \mathscr{L}(X, Y)$가 $\lVert S \rVert_{\mathrm{op}} \lVert R \rVert_{\mathrm{op}} < 1$을 만족한다고 하자. 그러면 $T + R$는 프레드홀름이고
   $$
   \begin{aligned}
   &\operatorname{ind}(T + R) = \operatorname{ind}(T), \\
   &\dim_{\mathbb{K}} \operatorname{Ker}(T + R) \\
   &\quad \le \dim_{\mathbb{K}} \operatorname{Ker} T, \\
   &\dim_{\mathbb{K}} (Y/\operatorname{Ran}(T + R)) \\
   &\quad \le \dim_{\mathbb{K}} (Y/\operatorname{Ran} T)
   \end{aligned}
   $$
   이다. 그런 $S$는 모든 프레드홀름 작용소 $T$에 있다. 따라서 프레드홀름 작용소 전체의 집합은 $\mathscr{L}(X, Y)$의 열린집합이고, 그 점마다 지표가 일정한 근방이 있다.
3. (콤팩트한 섭동) $T \in \mathscr{L}(X, Y)$가 프레드홀름이고 $R \in \mathscr{L}(X, Y)$가 콤팩트 작용소이면 $T + R$는 프레드홀름이고 $\operatorname{ind}(T + R) = \operatorname{ind}(T)$이다.
4. (길) $t \in [0, 1]$마다 $T_t \in \mathscr{L}(X, Y)$가 프레드홀름이고 $t$를 $T_t$로 보내는 함수 $[0, 1] \to \mathscr{L}(X, Y)$가 연속이면 $\operatorname{ind}(T_0) = \operatorname{ind}(T_1)$이다.
5. (지표가 $0$인 작용소) $T \in \mathscr{L}(X, Y)$가 프레드홀름이고 $\operatorname{ind}(T) = 0$인 것은 정확히, 전단사이고 $A^{-1} \in \mathscr{L}(Y, X)$인 $A \in \mathscr{L}(X, Y)$와 유한 계수 작용소 $F \in \mathscr{L}(X, Y)$가 있어 $T = A + F$일 때이다.
6. (가분인 경우) $X$가 가분이면, (1)의 (ii)에서는 $Y$도 가분이면, 정렬 가분이라는 가정을 따로 두지 않아도 된다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, Banach spaces, well-orderable separability, $\mathscr{L}(X, Y)$ and composition, the operator norm, compact and finite-rank operators, Fredholm operators and the index $\operatorname{ind}$, quasi-inverses, kernels and ranges, quotients of vector spaces, and dimension are as in the corresponding entries.

Let $X$, $Y$, $Z$ be Banach spaces over $\mathbb{K}$ with $X$ well-orderably separable. The following hold.

1. (Composition) Let $T \in \mathscr{L}(X, Y)$ and $S \in \mathscr{L}(Y, Z)$.
   - (i) If $S$ and $T$ are Fredholm, then so is $ST$, and $\operatorname{ind}(ST) = \operatorname{ind}(S) + \operatorname{ind}(T)$.
   - (ii) Let $Y$ also be well-orderably separable. If $ST$ is Fredholm and one of $S$ and $T$ is Fredholm, then so is the other.
   - (iii) If $X = Y = Z$, $ST = TS$, and $ST$ is Fredholm, then $S$ and $T$ are both Fredholm.
2. (Small perturbations) Let $T \in \mathscr{L}(X, Y)$ be Fredholm, let $S \in \mathscr{L}(Y, X)$ satisfy $TST = T$, and let $R \in \mathscr{L}(X, Y)$ satisfy $\lVert S \rVert_{\mathrm{op}} \lVert R \rVert_{\mathrm{op}} < 1$. Then $T + R$ is Fredholm and
   $$
   \begin{aligned}
   &\operatorname{ind}(T + R) = \operatorname{ind}(T), \\
   &\dim_{\mathbb{K}} \operatorname{Ker}(T + R) \\
   &\quad \le \dim_{\mathbb{K}} \operatorname{Ker} T, \\
   &\dim_{\mathbb{K}} (Y/\operatorname{Ran}(T + R)) \\
   &\quad \le \dim_{\mathbb{K}} (Y/\operatorname{Ran} T).
   \end{aligned}
   $$
   Such an $S$ exists for every Fredholm operator $T$. Hence the set of all Fredholm operators is open in $\mathscr{L}(X, Y)$, and each of its points has a neighbourhood on which the index is constant.
3. (Compact perturbations) If $T \in \mathscr{L}(X, Y)$ is Fredholm and $R \in \mathscr{L}(X, Y)$ is a compact operator, then $T + R$ is Fredholm and $\operatorname{ind}(T + R) = \operatorname{ind}(T)$.
4. (Paths) If $T_t \in \mathscr{L}(X, Y)$ is Fredholm for each $t \in [0, 1]$ and the function $[0, 1] \to \mathscr{L}(X, Y)$ sending $t$ to $T_t$ is continuous, then $\operatorname{ind}(T_0) = \operatorname{ind}(T_1)$.
5. (Operators of index $0$) $T \in \mathscr{L}(X, Y)$ is Fredholm with $\operatorname{ind}(T) = 0$ if and only if $T = A + F$ for some bijective $A \in \mathscr{L}(X, Y)$ with $A^{-1} \in \mathscr{L}(Y, X)$ and some finite-rank operator $F \in \mathscr{L}(X, Y)$.
6. (The separable case) If $X$ is separable, and in (1)(ii) $Y$ is separable too, the assumption of well-orderable separability need not be made.
:::

## 직관

핵의 차원과 상의 여차원은 작용소를 아주 조금 바꾸어도 줄 수 있습니다. 그런데 줄 때는 둘이 똑같이 줍니다. 핵에서 방향 하나가 사라지면, 그 방향의 벡터가 새로 $0$이 아닌 값을 가져 상에 방향 하나를 보탠다고 보면 됩니다. 그래서 차이인 지표는 그대로입니다. (2)는 작은 변화에서 두 수가 줄어들 수만 있다는 것까지 말합니다.

증명의 뼈대는 합성 공식입니다. $T$의 준역 $S$를 잡으면 $S(T + R)$는 가역인 작용소에서 유한 계수 작용소를 뺀 것이 됩니다. 이런 작용소의 지표는 $0$입니다. 지표가 합성에서 더해지므로 $T + R$의 지표는 $S$의 지표의 부호를 바꾼 것이고, 여기에 $R$은 나오지 않습니다. $R$이 콤팩트일 때도 같습니다.

(4)는 (2)를 길을 따라 이어 쓴 것입니다. 길의 어느 점에서나 가까운 점의 지표가 같으므로, 이어진 길을 따라가는 동안 지표가 바뀔 자리가 없습니다. 두 프레드홀름 작용소의 지표가 다르면, 프레드홀름이라는 성질을 잃지 않고 한쪽에서 다른 쪽으로 옮겨 갈 길이 없습니다.

## 증명

:::idea
(1)은 핵과 몫의 차원을 세는 선형대수이다. (2)와 (3)은 준역 $S$에 대하여 $S(T + R)$와 $(T + R)S$를 항등함수에 가까운 꼴로 만든 뒤 앳킨슨 정리와 (1)을 쓴다. (5)는 핵과 상의 여공간의 차원이 같으므로 둘을 잇는 사상을 더하는 것이다.
:::

:::hint
$\operatorname{Ker}(ST)$의 원소를 $T$로 보내면 $\operatorname{Ran} T \cap \operatorname{Ker} S$를 모두 얻는다.
:::

:::hint
(2)에서 $U = i_X + SR$와 $P = i_X - ST$라 하면 $S(T + R) = U - P$이다.
:::

:::hint
(4)에서 $\{t : \operatorname{ind}(T_t) = \operatorname{ind}(T_0)\}$은 $[0, 1]$에서 열린집합이고 여집합도 그렇다.
:::

:::proof
먼저 선형대수를 하나 적는다. 선형사상의 핵과 상이 유한차원이면 정의역도 유한차원이다. 핵의 기저와, 상의 기저의 원소마다 그리로 가는 벡터 하나씩을 모으면 정의역을 생성하기 때문이다. 이때 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)에 의해 정의역의 차원은 핵과 상의 차원의 합이다. 벡터공간 $V$의 부분공간 $W_1 \subseteq W_2$에 대하여 전사인 선형사상 $V/W_1 \to V/W_2$의 핵은 $W_2/W_1$이다([[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]의 (3)). 따라서 $V/W_1$이 유한차원인 것은 정확히 $V/W_2$와 $W_2/W_1$이 유한차원일 때이고, 이때 $\dim_{\mathbb{K}} (V/W_1) = \dim_{\mathbb{K}} (V/W_2) + \dim_{\mathbb{K}} (W_2/W_1)$이다. 아래에서 이 문단을 (가)라 한다.

**(1).** 부분공간 $M = \operatorname{Ran} T \cap \operatorname{Ker} S$와 $W = \operatorname{Ran} T + \operatorname{Ker} S$를 생각한다. 선형대수로 다음 세 가지를 얻는다.

(나) $T$를 제한한 $\operatorname{Ker}(ST) \to M$은 전사이고 핵은 $\operatorname{Ker} T$이다.

(다) $y + W$를 $Sy + \operatorname{Ran}(ST)$로 보내는 사상 $Y/W \to \operatorname{Ran} S/\operatorname{Ran}(ST)$는 동형사상이다. 실제로 $Sy \in \operatorname{Ran}(ST)$인 것은 $Sy = STx$인 $x$가 있다는 것, 곧 $y - Tx \in \operatorname{Ker} S$인 $x$가 있다는 것이고, 이것은 $y \in W$라는 것이다.

(라) $W/\operatorname{Ran} T$는 $\operatorname{Ker} S/M$과 동형이다. 이것은 가군의 제2·제3 동형 정리의 (2)이다.

(i) $S$와 $T$가 프레드홀름이라 하자. $M$은 $\operatorname{Ker} S$의 부분공간이므로 유한차원이고, 그 차원을 $a$라 하자. (나)와 (가)에 의해 $\operatorname{Ker}(ST)$는 유한차원이고
$$
\begin{aligned}
&\dim_{\mathbb{K}} \operatorname{Ker}(ST) \\
&\quad = \dim_{\mathbb{K}} \operatorname{Ker} T + a
\end{aligned}
$$
이다. (가)와 (라)에 의해
$$
\begin{aligned}
&\dim_{\mathbb{K}} (Y/W) \\
&\quad = \dim_{\mathbb{K}} (Y/\operatorname{Ran} T) \\
&\qquad - (\dim_{\mathbb{K}} \operatorname{Ker} S - a)
\end{aligned}
$$
이다. (가)를 $\operatorname{Ran}(ST) \subseteq \operatorname{Ran} S \subseteq Z$에 쓰고 (다)를 쓰면 $Z/\operatorname{Ran}(ST)$는 유한차원이고
$$
\begin{aligned}
&\dim_{\mathbb{K}} (Z/\operatorname{Ran}(ST)) \\
&\quad = \dim_{\mathbb{K}} (Z/\operatorname{Ran} S) \\
&\qquad + \dim_{\mathbb{K}} (Y/\operatorname{Ran} T) \\
&\qquad - \dim_{\mathbb{K}} \operatorname{Ker} S + a
\end{aligned}
$$
이다. $X$가 정렬 가분인 바나흐 공간이므로 프레드홀름 작용소의 (1)에 의해 $ST$는 프레드홀름이다. 핵의 차원에서 여차원을 빼면 $a$가 지워지고 $\operatorname{ind}(S) + \operatorname{ind}(T)$가 남는다.

(ii) $ST$와 $T$가 프레드홀름이라 하자. $\operatorname{Ran}(ST) \subseteq \operatorname{Ran} S$이므로 (가)에 의해 $Z/\operatorname{Ran} S$는 유한차원이다. (나)에 의해 $M$은 유한차원이고, (라)와 (가)에 의해 $\operatorname{Ker} S/M$은 $Y/\operatorname{Ran} T$의 부분공간과 동형이므로 유한차원이다. (가)에 의해 $\operatorname{Ker} S$는 유한차원이다. $Y$가 정렬 가분이므로 프레드홀름 작용소의 (1)에 의해 $S$는 프레드홀름이다.

$ST$와 $S$가 프레드홀름이라 하자. $\operatorname{Ker} T \subseteq \operatorname{Ker}(ST)$는 유한차원이다. (다)와 (가)에 의해 $Y/W$는 유한차원이고, (라)에 의해 $W/\operatorname{Ran} T$는 유한차원이다. (가)에 의해 $Y/\operatorname{Ran} T$는 유한차원이고 $T$는 프레드홀름이다.

(iii) $\operatorname{Ker} T \subseteq \operatorname{Ker}(ST)$이고 $\operatorname{Ker} S \subseteq \operatorname{Ker}(TS) = \operatorname{Ker}(ST)$이므로 두 핵은 유한차원이다. $\operatorname{Ran}(ST) \subseteq \operatorname{Ran} S$이고 $\operatorname{Ran}(ST) = \operatorname{Ran}(TS) \subseteq \operatorname{Ran} T$이므로 (가)에 의해 두 상의 여차원은 유한하다. 프레드홀름 작용소의 (1)에 의해 둘 다 프레드홀름이다.

**(2).** 프레드홀름 작용소의 (5)에 의해 $Y$는 정렬 가분이다. $P = i_X - ST$, $Q = i_Y - TS$라 하자. $TP = T - TST = o$이므로 $\operatorname{Ran} P \subseteq \operatorname{Ker} T$이고, $QT = o$이므로 $Q$는 $Y/\operatorname{Ran} T$에서 나가는 선형사상을 거친다. 따라서 $P$와 $Q$는 유한 계수 작용소이고, $S$는 $T$의 준역이다. $T$는 $S$의 준역이므로 앳킨슨 정리의 (2)에 의해 $S$는 프레드홀름이다. $ST = i_X - P$의 지표는 프레드홀름 작용소의 (3)에 의해 $0$이므로 (1)에 의해 $\operatorname{ind}(S) = -\operatorname{ind}(T)$이다.

$U = i_X + SR$, $V = i_Y + RS$라 하자. $\lVert SR \rVert_{\mathrm{op}} < 1$이고 $\lVert RS \rVert_{\mathrm{op}} < 1$이므로 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (3)의 (ii)에 의해 $U$와 $V$는 가역이다.
$$
\begin{aligned}
S(T + R) &= U - P, \\
(T + R)S &= V - Q
\end{aligned}
$$
이므로
$$
\begin{aligned}
U^{-1}S(T + R) &= i_X - U^{-1}P, \\
(T + R)SV^{-1} &= i_Y - QV^{-1}
\end{aligned}
$$
이다. $U^{-1}P$와 $QV^{-1}$은 유한 계수 작용소이므로 앳킨슨 정리의 (2)에 의해 $T + R$는 프레드홀름이다. 첫 식의 오른쪽의 지표는 $0$이고 $\operatorname{ind}(U^{-1}) = 0$이므로 (1)을 두 번 써서
$$
\begin{aligned}
0 &= \operatorname{ind}(S) + \operatorname{ind}(T + R) \\
&= \operatorname{ind}(T + R) - \operatorname{ind}(T)
\end{aligned}
$$
를 얻는다.

$(T + R)x = 0_Y$이면 $Ux = Px \in \operatorname{Ker} T$이다. $U$는 단사이므로 $\operatorname{Ker}(T + R)$의 차원은 $\operatorname{Ker} T$의 차원 이하이다. 여차원은 핵의 차원에서 지표를 뺀 것이고 지표가 같으므로, 여차원에 대한 부등식도 성립한다.

$TST = T$인 $S$는 앳킨슨 정리의 (1)에 의해 있다. 그런 $S$ 하나에 대하여 $\lVert R \rVert_{\mathrm{op}} < (\lVert S \rVert_{\mathrm{op}} + 1)^{-1}$인 모든 $R$에서 $T + R$가 프레드홀름이고 지표가 같으므로 마지막 문장이 나온다.

**(3).** 앳킨슨 정리의 (1)의 $S$를 잡으면 $i_X - ST$와 $i_Y - TS$는 유한 계수 작용소이고 $\operatorname{ind}(S) = -\operatorname{ind}(T)$이다. $Y$는 정렬 가분이다.
$$
\begin{aligned}
S(T + R) &= i_X - K_1, \\
K_1 &= (i_X - ST) - SR, \\
(T + R)S &= i_Y - K_2, \\
K_2 &= (i_Y - TS) - RS
\end{aligned}
$$
이고 $K_1$, $K_2$는 콤팩트 작용소의 (3)과 (6)에 의해 콤팩트 작용소이다. 앳킨슨 정리의 (2)에 의해 $T + R$는 프레드홀름이다. 프레드홀름 작용소의 (3)에 의해 $i_X - K_1$의 지표는 $0$이므로 (1)에 의해 $\operatorname{ind}(T + R) = -\operatorname{ind}(S) = \operatorname{ind}(T)$이다.

**(4).** $A = \{t \in [0, 1] : \operatorname{ind}(T_t) = \operatorname{ind}(T_0)\}$이라 하자. $s \in [0, 1]$이면 (2)와 연속성에 의해 $s$에 충분히 가까운 모든 $t \in [0, 1]$에서 $\operatorname{ind}(T_t) = \operatorname{ind}(T_s)$이다. 따라서 $A$와 $[0, 1] - A$는 둘 다 $[0, 1]$의 열린집합이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, 1]$은 연결이고 $0 \in A$이므로 [[connected-space|연결공간]]의 (1)에 의해 $A = [0, 1]$이다.

**(5).** $T$가 프레드홀름이고 지표가 $0$이라 하자. 프레드홀름 작용소의 (5)의 $X_0$과 $Y_0$을 잡고, $x$를 그 $\operatorname{Ker} T$-성분으로 보내는 사상을 $P$라 하자. $\operatorname{Ker} T$와 $X_0$은 닫힌집합이므로 [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (7)에 의해 $P$는 유계 작용소이다. $\operatorname{Ker} T$와 $Y_0$은 차원이 같으므로 전단사인 선형사상 $L : \operatorname{Ker} T \to Y_0$이 있고, [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 유계 작용소이다. $F = -LP$라 하면 $F$는 유한 계수 작용소이다. $A = T - F = T + LP$라 하자. $x = n + u$, $n \in \operatorname{Ker} T$, $u \in X_0$이면 $Ax = Ln + Tu$이다. $T$는 $X_0$에서 $\operatorname{Ran} T$로의 전단사이고 $L$은 $\operatorname{Ker} T$에서 $Y_0$으로의 전단사이며 $Y$는 $\operatorname{Ran} T$, $Y_0$의 내부 직합이므로 $A$는 전단사이다. 세 원리의 정렬 가분 판의 (3)에 의해 $A^{-1}$은 유계 작용소이고 $T = A + F$이다.

거꾸로 $T = A + F$라 하자. 프레드홀름 작용소의 (2)의 (i)에 의해 $A$는 프레드홀름이고 지표가 $0$이다. $F$는 콤팩트 작용소이므로 (3)에 의해 $T$도 그렇다.

**(6).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[유한차원에서 세어 보기]
$X = \mathbb{K}^3$, $Y = \mathbb{K}^2$, $Z = \mathbb{K}^4$이면 모든 $T : X \to Y$의 지표는 $1$, 모든 $S : Y \to Z$의 지표는 $-2$, $ST$의 지표는 $3 - 4 = -1$입니다. 합성 공식은 가운데 공간의 차원이 지워진다는 말입니다. $S$와 $T$가 영사상이면 $ST$의 핵은 $3$차원이고 여차원은 $4$입니다. 증명의 $a$는 $\operatorname{Ran} T \cap \operatorname{Ker} S = \{0\}$의 차원 $0$입니다.
:::

:::example[핵과 여차원이 함께 준다]
$\ell^2(\mathbb{N})$에서 첫 좌표를 $0$으로 만드는 사영을 $T$라 합시다. 핵도 여차원도 $1$이고 지표는 $0$입니다. $S = T$로 두면 $TST = T$이고 $\lVert S \rVert_{\mathrm{op}} = 1$입니다. $0 < \varepsilon < 1$이고 $Rx = \varepsilon x(1)e_1$이면 $T + R$는 가역이므로 핵과 여차원이 모두 $0$으로 줄었습니다. $Rx = -x(2)e_2$이면 $\lVert R \rVert_{\mathrm{op}} = 1$이고 $T + R$의 핵은 $e_1$, $e_2$가 생성하는 $2$차원 공간입니다. (2)의 부등식 $\lVert S \rVert_{\mathrm{op}} \lVert R \rVert_{\mathrm{op}} < 1$을 $\le 1$로 바꾸면 핵의 차원이 늘 수 있습니다.
:::

:::counterexample[크기의 조건을 없애면 지표도 변한다]
$1 \le p < \infty$이고 $\ell^p(\mathbb{N})$에서 $T = \mathsf{S}_{+}$, $S = \mathsf{S}_{-}$라 합시다. $TST = T$이고 $\lVert S \rVert_{\mathrm{op}} = 1$입니다. $R = -\mathsf{S}_{+}$이면 $\lVert R \rVert_{\mathrm{op}} = 1$이고 $T + R$는 영사상이라 프레드홀름이 아닙니다. $R = 3i - \mathsf{S}_{+}$($i$는 항등함수)이면 $T + R = 3i$는 가역이어서 지표가 $0$인데, $T$의 지표는 $-1$입니다.
:::

:::counterexample[합성만 프레드홀름인 경우]
$\ell^2(\mathbb{N})$에서 $n$번째 좌표를 $2n$번째 자리로 옮기는 작용소를 $T$, 짝수 번째 좌표만 차례로 읽는 작용소를 $S$라 합시다. $ST$는 항등함수이므로 프레드홀름이지만 $T$의 상의 여차원과 $S$의 핵은 무한차원입니다. (1)의 (ii)에서 둘 가운데 하나가 프레드홀름이라는 가정이, (iii)에서 $ST = TS$라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$T$가 가역이고 $S = T^{-1}$이면 (2)는 무엇이 되는가?]
$\lVert T^{-1} \rVert_{\mathrm{op}} \lVert R \rVert_{\mathrm{op}} < 1$이면 $T + R$의 핵의 차원과 여차원이 $0$ 이하, 곧 $0$이라는 것입니다. 가역인 작용소를 조금 바꾸어도 가역이라는 사실을 다시 얻습니다.
:::

:::check[(4)에서 길의 중간에 프레드홀름이 아닌 작용소가 하나 있으면 어떻게 되는가?]
결론이 깨질 수 있습니다. $\ell^2(\mathbb{N})$에서 $T_t = (1 - t)\mathsf{S}_{+} + t\,i$($i$는 항등함수)는 연속인 길이고 $T_0$의 지표는 $-1$, $T_1$의 지표는 $0$입니다. 따라서 길의 어딘가에 프레드홀름이 아닌 작용소가 있습니다. 실제로 $t = 1/2$에서는 $\frac{1}{2}(\mathsf{S}_{+} + i)$이고, 이것은 상이 닫혀 있지 않습니다.
:::
