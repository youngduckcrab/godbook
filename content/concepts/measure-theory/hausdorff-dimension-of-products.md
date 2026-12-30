---
title: 곱의 하우스도르프 차원
title_en: Hausdorff Dimension of Products
aliases: [곱집합의 하우스도르프 차원, Hausdorff dimension of a product set]
kind: theorem
field: measure-theory
msc: ["28A78", "28A80"]
level: undergrad
summary: "두 콤팩트 집합의 점을 이어 붙인 집합의 하우스도르프 차원이 두 하우스도르프 차원의 합 이상이고, 한쪽의 하우스도르프 차원과 다른 쪽의 위 상자 차원의 합 이하임을 증명한다. 한쪽의 두 차원이 같으면 등식이다."
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, finite-set, natural-numbers-are-infinite, sum-over-a-finite-set, well-ordering-principle, order-properties-of-reals, upper-bound-and-supremum, natural-logarithm, real-power, geometric-series, geometric-sequence-limit, countably-infinite-set, rationals-are-countable, strings-over-countable-alphabet-are-countable, compact-space, compact-metric-closed-and-bounded, diameter, closed-interval-is-compact, euclidean-metric-on-rn, rn-identifications-and-concatenation, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, pairing-of-natural-numbers, nonnegative-double-series, covering-number-at-a-scale, box-dimension, box-dimension-by-grids, box-dimension-of-products, hausdorff-measure, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume, hausdorff-and-box-dimension, mass-distribution-principle, hausdorff-measure-of-the-cantor-set, frostman-lemma-for-compact-sets]
proof: full
sources:
  - ref: lima-moreira-marstrand
    loc: "2.2절 Dyadic squares, 성질 (1)–(4) (p.3–4)"
    checked: original
    note: "출처는 평면의 이진 정사각형의 성질과, 집합 하나를 한 변의 길이가 그 지름의 두 배 이하인 이진 정사각형 네 개로 덮는 방법을 적는다. 이 항목은 이진 정육면체를 이어 붙인 것이 다시 이진 정육면체임을 써서 두 이진 질량의 곱을 만든다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이며, 위 상자 차원 $\overline{\dim}_{\mathrm B}$는 [[box-dimension]]의 것이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이다. $n$, $m$은 자연수이고, $\mathbb{R}^n$, $\mathbb{R}^m$, $\mathbb{R}^{n+m}$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 것이고, $E \subseteq \mathbb{R}^n$, $F \subseteq \mathbb{R}^m$에 대하여
$$
\begin{aligned}
E \frown F = \{&x \frown y : \\
&x \in E,\ y \in F\} \subseteq \mathbb{R}^{n+m}
\end{aligned}
$$
은 [[box-dimension-of-products|곱의 상자 차원]]의 것이다. 콤팩트 집합 $K$와 실수 $s \ge 0$에 대한 실수 $T_{K,s}$는 [[frostman-lemma-for-compact-sets|콤팩트 집합의 프로스트만 보조정리]]의 것이다. $E$와 $F$는 공집합이 아니다.

다음이 성립한다.

1. (아래에서) $E \subseteq \mathbb{R}^n$과 $F \subseteq \mathbb{R}^m$이 콤팩트이면 $E \frown F$도 콤팩트이고, 다음이 성립한다.
   - (i) $s$, $t$가 $0$ 이상인 실수이고 $\mathscr{H}^s(E) > 0$, $\mathscr{H}^t(F) > 0$이면
     $$
     \begin{aligned}
     &\mathscr{H}^{s+t}(E \frown F) \\
     &\quad \ge \frac{T_{E,s}\, T_{F,t}}{2^{n+m+s+t}} > 0
     \end{aligned}
     $$
     이다.
   - (ii) $\dim_{\mathrm H} E + \dim_{\mathrm H} F \le \dim_{\mathrm H}(E \frown F)$이다.
2. (위에서) $E \subseteq \mathbb{R}^n$이고 $F \subseteq \mathbb{R}^m$이 유계이면
   $$
   \begin{aligned}
   &\dim_{\mathrm H}(E \frown F) \\
   &\quad \le \dim_{\mathrm H} E + \overline{\dim}_{\mathrm B} F
   \end{aligned}
   $$
   이다. $E$가 유계일 필요는 없고, 두 집합이 콤팩트일 필요도 없다. $E$와 $F$의 자리를 바꾸어, $E$가 유계이고 $F \subseteq \mathbb{R}^m$이 아무 집합이면 $\dim_{\mathrm H}(E \frown F) \le \overline{\dim}_{\mathrm B} E + \dim_{\mathrm H} F$이다.
3. (등식이 되는 경우) $E$와 $F$가 콤팩트이고, $\dim_{\mathrm H} F = \overline{\dim}_{\mathrm B} F$이거나 $\dim_{\mathrm H} E = \overline{\dim}_{\mathrm B} E$이면
   $$
   \begin{aligned}
   &\dim_{\mathrm H}(E \frown F) \\
   &\quad = \dim_{\mathrm H} E + \dim_{\mathrm H} F
   \end{aligned}
   $$
   이다.
4. ($\mathbb{R}$의 두 부분집합) $E, F \subseteq \mathbb{R}$이 공집합이 아니면, $\mathbb{R}^2$의 부분집합 $\{(x, y) : x \in E,\ y \in F\}$에 대해서도 $n = m = 1$일 때의 (1)의 (ii), (2), (3)이 성립한다. 이때 가정과 오른쪽의 차원은 $\mathbb{R}$의 부분집합 $E$, $F$의 것이다.
:::

:::english
Let $E \subseteq \mathbb{R}^n$ and $F \subseteq \mathbb{R}^m$ be nonempty, and let $E \frown F = \{x \frown y : x \in E,\ y \in F\} \subseteq \mathbb{R}^{n+m}$ be the set of concatenated vectors. For a compact set $K$ and $s \ge 0$ let $T_{K,s}$ be the number from Frostman's lemma for compact sets.

1. (From below) If $E$ and $F$ are compact, then so is $E \frown F$, and
   - (i) if $s, t \ge 0$, $\mathscr{H}^s(E) > 0$ and $\mathscr{H}^t(F) > 0$, then $\mathscr{H}^{s+t}(E \frown F) \ge T_{E,s} T_{F,t}/2^{n+m+s+t} > 0$;
   - (ii) $\dim_{\mathrm H} E + \dim_{\mathrm H} F \le \dim_{\mathrm H}(E \frown F)$.
2. (From above) If $F$ is bounded, then $\dim_{\mathrm H}(E \frown F) \le \dim_{\mathrm H} E + \overline{\dim}_{\mathrm B} F$. The set $E$ need not be bounded, and neither set need be compact. With the roles exchanged, if $E$ is bounded and $F$ is arbitrary, then $\dim_{\mathrm H}(E \frown F) \le \overline{\dim}_{\mathrm B} E + \dim_{\mathrm H} F$.
3. (Equality) If $E$ and $F$ are compact and $\dim_{\mathrm H} F = \overline{\dim}_{\mathrm B} F$ or $\dim_{\mathrm H} E = \overline{\dim}_{\mathrm B} E$, then $\dim_{\mathrm H}(E \frown F) = \dim_{\mathrm H} E + \dim_{\mathrm H} F$.
4. (Two subsets of $\mathbb{R}$) If $E, F \subseteq \mathbb{R}$ are nonempty, then (1)(ii), (2) and (3) with $n = m = 1$ also hold for the subset $\{(x, y) : x \in E,\ y \in F\}$ of $\mathbb{R}^2$, where the hypotheses and the dimensions on the right refer to $E$ and $F$ as subsets of $\mathbb{R}$.
:::

## 직관

선분과 선분을 곱하면 정사각형이 되고 차원은 $1 + 1 = 2$입니다. 차원이 정수가 아닌 집합에서도 곱의 차원은 차원의 합일까요? 상자 차원에서는 두 집합이 모두 상자 차원을 가지면 그랬습니다. 하우스도르프 차원에서는 아래쪽과 위쪽을 따로 보아야 합니다.

아래쪽은 질량으로 봅니다. $E$와 $F$ 위에 질량을 잘 놓았다고 합시다. 곱에는 두 질량의 곱을 놓습니다. 변이 $2^{-k}$인 정육면체는 $E$ 쪽 정육면체와 $F$ 쪽 정육면체를 이어 붙인 것이므로, 그 질량은 많아야 $2^{-ks}$과 $2^{-kt}$의 곱의 상수배, 곧 $2^{-k(s+t)}$의 상수배입니다. 그래서 곱의 차원은 $s + t$ 이상입니다. 질량이 있다는 것은 프로스트만 보조정리가 보장합니다.

위쪽은 덮개로 봅니다. $E$를 크기가 제각각인 집합 $U_i$로 덮었다고 합시다. $U_i$와 $F$의 곱을 덮으려면 $F$를 $U_i$와 같은 크기의 조각으로 잘라야 합니다. 어떤 크기가 나올지 미리 알 수 없으므로 $F$는 모든 작은 눈금에서 조각의 수가 잘 눌려야 하고, 그것을 말해 주는 것이 위 상자 차원입니다. 그래서 오른쪽에 $\dim_{\mathrm H} F$가 아니라 $\overline{\dim}_{\mathrm B} F$가 옵니다.

## 증명

:::idea
(1)은 프로스트만 보조정리가 주는 두 이진 질량을 곱하여 $E \frown F$ 위의 이진 질량을 만들고 질량 분포 원리를 쓴다. (2)는 $E$의 좋은 덮개의 원소 $U_i$마다 $F$를 크기가 같은 격자 정육면체로 잘라 곱의 덮개를 만든다.
:::

:::hint
$\mathbb{R}^{n+m}$의 수준 $k$의 이진 정육면체는 $Q \frown Q'$ 꼴로 정확히 한 가지로 쓰이고, 그 자식은 자식끼리 이어 붙인 것이다.
:::

:::hint
$U_i$가 한 점이면 크기가 $0$이어서 $F$를 자를 눈금이 없다. 이때는 아주 작은 눈금을 식으로 정해 준다.
:::

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "차원 (n)"은 [[hausdorff-dimension]]의 번호, "이어 붙이기 (n)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 번호, "덮개 수 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 번호, "질량 (n)"은 [[mass-distribution-principle|질량 분포 원리]]의 번호, "프로스트만 (n)"은 [[frostman-lemma-for-compact-sets|콤팩트 집합의 프로스트만 보조정리]]의 번호, "합 (n)"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호이다.

**(1).** $E \frown F$가 콤팩트인 것은 이어 붙이기 (4)의 (vii)이다.

(i) 프로스트만 (3)의 이진 질량을 $\mu = \mu_{E,s}$, $\nu = \mu_{F,t}$라 하자. [[box-dimension-of-products|곱의 상자 차원]]의 (1)에 의해 $\mathbb{R}^{n+m}$의 $\mathcal{D}_k$의 원소는 $\mathbb{R}^n$의 $Q \in \mathcal{D}_k$와 $\mathbb{R}^m$의 $Q' \in \mathcal{D}_k$에 대한 $Q \frown Q'$ 꼴로 정확히 한 가지로 쓰인다. 그래서
$$
\rho(Q \frown Q') = \mu(Q)\,\nu(Q')
$$
으로 $\mathbb{R}^{n+m}$의 이진 정육면체 전체에서 정해진 함수 $\rho$가 있다. $\rho$가 이진 질량임을 보이자.

(DM1)은 분명하다. (DM2)를 보자. $Q_1 \frown Q_1' \in \mathcal{D}_{k+1}$이 $Q \frown Q' \in \mathcal{D}_k$에 포함되는 것은 정확히 $Q_1 \subseteq Q$이고 $Q_1' \subseteq Q'$일 때이다. 정육면체가 공집합이 아니고, 이어 붙인 벡터가 두 부분을 정하기 때문이다(이어 붙이기 (4)의 (i)). 따라서 $Q \frown Q'$에 포함되는 $\mathcal{D}_{k+1}$의 원소에 걸친 $\rho$의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (8)에 의해 $Q$의 자식에 걸친 $\mu$의 합과 $Q'$의 자식에 걸친 $\nu$의 합의 곱이고, $\mu(Q)\nu(Q') = \rho(Q \frown Q')$이다. (DM3)을 보자. $\rho(Q \frown Q') \ne 0$인 것은 정확히 $\mu(Q) \ne 0$이고 $\nu(Q') \ne 0$일 때이므로 수준 $0$에서 그런 것은 유한 개이고, 같은 (8)에 의해 값의 합은 $1 \cdot 1 = 1$이다.

$\rho(Q \frown Q') > 0$이면 $x \in Q \cap E$와 $y \in Q' \cap F$가 있고 $x \frown y$는 $Q \frown Q'$과 $E \frown F$의 공통 원소이다. 곧 $\rho$는 $E \frown F$ 위에 놓인다. 프로스트만 (3)에 의해 모든 $k$와 $Q, Q' \in \mathcal{D}_k$에서
$$
\begin{aligned}
\rho(Q \frown Q') &\le \frac{2^{-ks}}{T_{E,s}} \cdot \frac{2^{-kt}}{T_{F,t}} \\
&= \frac{1}{T_{E,s} T_{F,t}}\, 2^{-k(s+t)}
\end{aligned}
$$
이므로, 질량 (3)을 $n + m$, $s + t$, $k_0 = 0$, $c = 1/(T_{E,s}T_{F,t})$로 쓰면 결론이 나온다.

(ii) $Z_E$를 $\mathscr{H}^s(E) > 0$인 $0$ 이상인 실수 $s$ 전체의 집합, $Z_F$를 $\mathscr{H}^t(F) > 0$인 $0$ 이상인 실수 $t$ 전체의 집합이라 하자. 프로스트만 (4)에 의해 두 집합은 $0$을 원소로 갖고 상한이 각각 $\dim_{\mathrm H} E$, $\dim_{\mathrm H} F$이다. $s \in Z_E$, $t \in Z_F$이면 (i)과 차원 (2)의 (iii)에 의해 $s + t \le \dim_{\mathrm H}(E \frown F)$이다. $t$를 고정하고 $s$에 대한 상한을 잡으면 $\dim_{\mathrm H} E + t \le \dim_{\mathrm H}(E \frown F)$이고, 다시 $t$에 대한 상한을 잡으면 결론이다. 세 차원은 차원 (3)의 (ii)에 의해 모두 실수이다.

**(2).** $s > \dim_{\mathrm H} E$와 $t > \overline{\dim}_{\mathrm B} F$인 실수 $s$, $t$를 잡고 $\mathscr{H}^{s+t}(E \frown F) = 0$을 보이자. 두 차원이 $0$ 이상이므로 $s$와 $t$는 양수이다. [[box-dimension-by-grids|격자, 공, 떨어진 점으로 세기]]의 (5)의 (i)에 의해 양의 실수 $C$가 있어, $0 < \delta \le 1$인 모든 실수 $\delta$에서 $F$와 만나는 $\mathcal{D}(\delta)$의 원소의 개수 $G(F, \delta)$는 $C\delta^{-t}$ 이하이다.

$\varepsilon$을 양의 실수라 하자. 차원 (1)에 의해 $\mathscr{H}^s(E) = 0$이고 $\mathscr{H}^s_1(E) = 0$이므로, $\sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) < \varepsilon$인 $E$의 $1$-덮개열 $(U_i)$가 있다. 자연수 $i$마다 실수 $\delta_i$를 다음과 같이 정한다.

- $U_i \ne \emptyset$이고 $\operatorname{diam} U_i > 0$이면 $\delta_i = \operatorname{diam} U_i$이다.
- 그 밖의 경우 $\delta_i = 2^{-k}$이다. 여기서 $k$는 $(2^{-k})^s \le \varepsilon 2^{-i}$인 가장 작은 자연수이다. $(2^{-k})^s = (2^{-s})^k$이고 $0 < 2^{-s} < 1$이므로 그런 $k$가 있다([[geometric-sequence-limit|등비수열의 극한]]의 1).

$0 < \delta_i \le 1$이고, $U_i \ne \emptyset$이면 $\operatorname{diam} U_i \le \delta_i$이며, 언제나 $\delta_i^s \le \operatorname{dm}_s(U_i) + \varepsilon 2^{-i}$이다. 합 (5)와 [[geometric-series|등비급수]]의 2에 의해
$$
\sum_{i=1}^{\infty} \delta_i^s \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) + \varepsilon < 2\varepsilon
$$
이다.

$\mathbb{Z}^m$의 원소는 $\mathbb{Q}$ 위의 길이 $m$인 기호열이다. [[rationals-are-countable|유리수의 가산성]]의 (5)에 의해 $\mathbb{Q}$는 가산이므로 [[strings-over-countable-alphabet-are-countable|기호열의 가산성]]의 (2)에 의해 $\mathbb{Z}^m$은 가산이다. $a \in \mathbb{N}$에 첫째 성분이 $a$이고 나머지가 $0$인 원소를 대응시키는 함수가 단사이므로 $\mathbb{Z}^m$은 무한집합이고, 따라서 전단사 $e : \mathbb{N} \to \mathbb{Z}^m$이 있다. 자연수 $i$, $l$에 대하여 덮개 수 항목의 격자 정육면체 $Q_{\delta_i}(e(l)) \subseteq \mathbb{R}^m$을 써서
$$
W(i, l) = U_i \frown \bigl( Q_{\delta_i}(e(l)) \cap F \bigr)
$$
으로 둔다. $x \in E$, $y \in F$이면 $x \in U_i$인 $i$가 있고, 덮개 수 (4)의 (i)에 의해 $y \in Q_{\delta_i}(e(l))$인 $l$이 있으므로 $x \frown y \in W(i, l)$이다. 곧 $W(i, l)$들은 $E \frown F$를 덮는다.

$W(i, l)$이 공집합이 아니라 하자. 그 두 점 $x \frown y$, $x' \frown y'$의 거리는 이어 붙이기 (4)의 (ii), (iii)과 덮개 수 (5)의 (i)에 의해
$$
\begin{aligned}
&\lVert x - x' \rVert + \lVert y - y' \rVert \\
&\quad \le \operatorname{diam} U_i + \sqrt{m}\,\delta_i \\
&\quad \le (1 + \sqrt{m})\delta_i
\end{aligned}
$$
이하이다. 따라서 $W(i, l)$은 유계이고, $B = (1 + \sqrt{m})^{s+t}$으로 두면 측도 (1)의 (iii)에 의해 $\operatorname{dm}_{s+t}(W(i, l)) \le B\,\delta_i^{s+t}$이다. $i$를 고정할 때 $W(i, l) \ne \emptyset$이면 $Q_{\delta_i}(e(l))$은 $F$와 만나고, $l$이 다르면 이 정육면체도 다르므로 그런 $l$은 많아야 $G(F, \delta_i) \le C\delta_i^{-t}$개이다. 나머지 $l$에서는 지름값이 $0$이므로 합 (7)에 의해
$$
\begin{aligned}
\sum_{l=1}^{\infty} \operatorname{dm}_{s+t}(W(i, l)) &\le C\delta_i^{-t} \cdot B\,\delta_i^{s+t} \\
&= BC\,\delta_i^s
\end{aligned}
$$
이다.

[[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 $\kappa_1$, $\kappa_2$로 $j$번째 항이 $W(\kappa_1(j), \kappa_2(j))$인 집합열을 만들면, 이것은 모든 항이 유계이고 $E \frown F$를 덮으며, [[nonnegative-double-series|0 이상인 항의 이중급수]]의 (2)와 합 (5)에 의해 그 $(s+t)$-지름값의 합은 $\sum_{i=1}^{\infty} BC\,\delta_i^s \le 2BC\varepsilon$ 이하이다. $B$와 $C$는 $\varepsilon$과 상관없으므로 측도 (7)의 (b)에 의해 $\mathscr{H}^{s+t}(E \frown F) = 0$이고, 차원 (2)의 (ii)에 의해 $\dim_{\mathrm H}(E \frown F) \le s + t$이다. $s$와 $t$는 각각 $\dim_{\mathrm H} E$와 $\overline{\dim}_{\mathrm B} F$보다 큰 아무 실수이므로 첫 부등식이 성립한다.

자리를 바꾼 문장은 다음과 같다. $x \frown y$를 $y \frown x$로 보내는 함수 $E \frown F \to F \frown E$는 이어 붙이기 (4)의 (i)에 의해 잘 정해진 전단사이고, 같은 (4)의 (ii), (iii)에 의해
$$
\begin{aligned}
&\lVert x \frown y - x' \frown y' \rVert^2 \\
&\quad = \lVert x - x' \rVert^2 + \lVert y - y' \rVert^2 \\
&\quad = \lVert y \frown x - y' \frown x' \rVert^2
\end{aligned}
$$
이므로 거리를 보존한다. [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 $\dim_{\mathrm H}(E \frown F) = \dim_{\mathrm H}(F \frown E)$이고, 방금 증명한 것을 $F \frown E$에 쓰면 된다.

**(3).** 콤팩트 집합은 유계이므로([[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (3)) (1)의 (ii)와 (2)에 의해
$$
\begin{aligned}
&\dim_{\mathrm H} E + \dim_{\mathrm H} F \\
&\quad \le \dim_{\mathrm H}(E \frown F) \\
&\quad \le \dim_{\mathrm H} E + \overline{\dim}_{\mathrm B} F
\end{aligned}
$$
이다. $\dim_{\mathrm H} F = \overline{\dim}_{\mathrm B} F$이면 양끝이 같다. $\dim_{\mathrm H} E = \overline{\dim}_{\mathrm B} E$이면 (2)의 자리를 바꾼 부등식을 쓴다.

**(4).** $E^{*} = \{xe_1 : x \in E\}$, $F^{*} = \{ye_1 : y \in F\}$는 $\mathbb{R}^1$의 부분집합이고 $(xe_1) \frown (ye_1) = (x, y)$이므로 주어진 집합은 $E^{*} \frown F^{*}$이다. $E^{*}$와 $F^{*}$는 $E$, $F$와 하우스도르프 차원이 같고(립시츠·횔더 사상과 하우스도르프 측도의 (5)의 (iii)), $E$가 유계이면 $E^{*}$도 유계이고 위 상자 차원이 같으며([[box-dimension]]의 (5)), $E$가 콤팩트이면 $E^{*}$도 콤팩트이다(질량 (5)). $F$에서도 같다. 따라서 $E^{*} \frown F^{*}$에 (1)–(3)을 쓰면 된다.
:::

## 예시와 반례

:::example[칸토어의 삼분 집합과 구간의 곱]
$C$가 칸토어의 삼분 집합일 때 평면의 집합 $\{(x, y) : x \in C,\ 0 \le y \le 1\}$을 봅시다. 세로로 선 선분을 $C$를 따라 늘어놓은 모양입니다. $C$와 $[0, 1]$은 콤팩트이고 $\dim_{\mathrm H} C = \frac{\ln 2}{\ln 3}$입니다([[hausdorff-measure-of-the-cantor-set|칸토어의 삼분 집합의 측도는 1]]의 (3)). 구간의 하우스도르프 차원은 $1$이고([[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (1)), $\mathbb{R}$의 부분집합의 위 상자 차원은 $1$ 이하이므로 [[hausdorff-and-box-dimension|두 차원의 비교]]의 (2)에 의해 위 상자 차원도 $1$입니다. (4)와 (3)에 의해 이 집합의 하우스도르프 차원은 $1 + \frac{\ln 2}{\ln 3} = 1.6309\cdots$입니다.
:::

:::example[한쪽이 유한집합일 때]
$F$가 공집합이 아닌 유한집합이면 하우스도르프 차원과 상자 차원이 모두 $0$입니다. $E$가 콤팩트이면 (3)에 의해 $E \frown F$의 차원은 $E$의 차원과 같습니다. $E \frown F$는 $E$를 유한 개의 자리에 옮겨 놓은 것이므로 짐작과 맞습니다.
:::

:::counterexample[(2)에서 유계를 빼면]
$F$가 유계가 아니면 위 상자 차원이 정해져 있지 않아 (2)를 쓸 수 없습니다. $F$를 유계인 조각으로 나누어야 합니다. 예컨대 $F = \mathbb{Z}$이면 $\{(x, y) : x \in E,\ y \in \mathbb{Z}\}$는 $E$를 가산 개의 자리에 옮겨 놓은 집합입니다. $E$가 콤팩트이면 [[hausdorff-dimension]]의 (4)의 (ii)에 의해 그 차원은 $E$의 차원과 같습니다.
:::

:::counterexample[곱이 아닌 집합]
평면의 대각선 $\{(x, x) : 0 \le x \le 1\}$은 첫째 좌표의 집합과 둘째 좌표의 집합이 모두 $[0, 1]$이지만 하우스도르프 차원은 $1$입니다. $x$를 $(x, x)$로 보내는 함수가 거리를 $\sqrt{2}$배로 늘리는 닮음이기 때문입니다. (1)은 두 집합의 점을 모두 짝지은 집합에 관한 것입니다.
:::

## 확인 질문

:::check[$C$가 칸토어의 삼분 집합일 때 $\{(x, y) : x \in C,\ y \in C\}$의 하우스도르프 차원의 하한을 구하라.]
$2 \cdot \frac{\ln 2}{\ln 3} = \frac{\ln 4}{\ln 3}$ 이상입니다. (4)와 (1)의 (ii)입니다. 이 집합은 변이 $3^{-m}$인 정사각형 $4^m$개로 덮이므로 $\frac{\ln 4}{\ln 3}$차원 측도가 유한하고, 하우스도르프 차원은 꼭 $\frac{\ln 4}{\ln 3}$입니다.
:::

:::check[(1)의 (i)에서 $s = 0$을 허용한 것이 어디에 쓰이는가?]
$\dim_{\mathrm H} E = 0$일 때입니다. 이때 $\mathscr{H}^s(E) > 0$인 $s$는 $0$뿐이고, $s = 0$에서도 이진 질량이 있으므로 (ii)를 따로 나누지 않고 증명할 수 있습니다.
:::

:::check[(2)의 증명에서 $F$를 자르는 눈금을 모든 $i$에서 같은 수로 잡으면 어떻게 되는가?]
$U_i$보다 훨씬 큰 조각이 곱의 지름을 키우거나, 훨씬 작은 조각이 개수를 늘립니다. 조각의 크기를 $U_i$의 지름에 맞추어야 개수 $C\delta_i^{-t}$과 지름값 $B\delta_i^{s+t}$의 곱이 $\delta_i^s$의 상수배가 됩니다.
:::
