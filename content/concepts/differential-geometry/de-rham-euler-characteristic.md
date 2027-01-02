---
title: 드람 코호몰로지로 정의한 오일러 표수
title_en: "Euler Characteristic via De Rham Cohomology"
aliases: ["오일러 표수", "다양체의 오일러 표수", "드람 오일러 표수", "Euler characteristic of a manifold", "de Rham Euler characteristic"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55N30", "57R20"]
level: grad
summary: "드람 코호몰로지의 차원의 교대합으로 다양체의 오일러 표수를 정의한다. 두 열린집합으로 나눌 때의 더하기, 곱과 유한 겹 피복에서의 곱하기를 증명하고, 콤팩트한 홀수 차원 다양체에서는 방향과 관계없이 0임을 보인다. 구면, 원환면, 실사영공간, 클라인 병의 값을 구한다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, smooth-orientation-double-cover, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, de-rham-cohomology-of-spheres, cohomology-of-a-finite-quotient, convex-good-cover, convex-set, de-rham-poincare-duality, de-rham-kunneth-formula, covering-map, lifting-criterion, uniqueness-of-lifts, contractible-space, real-projective-space-and-grassmannian]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 6절 마지막의 구면 계산과 Exercise 10·11, p.45–46; 6장 Top cohomology, Poincare duality, and degree, 3절 Poincare duality, Corollary 3.2, p.55"
    checked: original
    note: "출처는 구면의 코호몰로지를 본문에서 계산하고 원환면과 클라인 병은 연습문제로 남기며, 콤팩트한 경우의 차원의 대칭을 Corollary 3.2로 적는다."
  - ref: benedetti-differential-topology
    loc: "Corollary 14.1, p. 238; 14.4–14.6, p. 240–243"
    checked: original
    note: "접다발의 오일러 류로 정한 오일러–푸앵카레 지표를 다룬다. 이 항목은 코호몰로지의 차원의 교대합으로 정의한다. 홀수 차원에서 0이라는 것은 (4)에, p. 241의 피복의 식은 (3)에, p. 242의 곱의 식은 (2)에 해당하고, p. 243의 이어 붙인 것의 식은 (1)의 (ii)와 비슷한 꼴이다. 구면의 값은 p. 241, 실사영공간의 값은 p. 242에 있으며 예시 '실사영공간과 구면'과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H^k$는 [[de-rham-cohomology|드람 코호몰로지]], 매끄러운 호모토피 동치는 [[homotopy-invariance-of-de-rham-cohomology|드람 코호몰로지의 호모토피 불변성]], 볼록한 좋은 덮개는 [[convex-good-cover|그 항목]], 국소 미분동형은 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]], 피복 사상은 [[covering-map|그 항목]]의 것이다. $M$은 경계가 없는 $m$차원 [[abstract-smooth-manifold|매끄러운 다양체]]이다.

**오일러 표수.** 모든 $k$에서 $H^k(M)$이 유한차원일 때
$$
\chi(M) = \sum_{k=0}^{m} (-1)^k \dim H^k(M)
$$
을 $M$의 **오일러 표수**(Euler characteristic)라 한다. $M$이 유한한 볼록한 좋은 덮개를 가지면, 특히 콤팩트하면, 이 가정이 성립한다. $\chi(\emptyset) = 0$이다.

다음이 성립한다.

1. (더하기)
   - (i) $M$과 $M'$이 매끄럽게 호모토피 동치이고 $M'$의 모든 코호몰로지가 유한차원이면 $M$도 그렇고 $\chi(M) = \chi(M')$이다. 미분동형일 때에도 그렇다.
   - (ii) $U$, $V$가 $M = U \cup V$인 열린집합이고 $U$, $V$, $U \cap V$의 모든 코호몰로지가 유한차원이면 $M$도 그렇고
     $$
     \begin{aligned}
     \chi(M) = {}&\chi(U) + \chi(V) \\
     &- \chi(U \cap V)
     \end{aligned}
     $$
     이다. 특히 $U \cap V = \emptyset$이면 $\chi(M) = \chi(U) + \chi(V)$이다.
2. (곱) $M$과 $N$이 유한한 볼록한 좋은 덮개를 가지면 $\chi(M \times N) = \chi(M)\,\chi(N)$이다.
3. (피복) $M$이 유한한 볼록한 좋은 덮개를 갖고, $r \ge 1$이며, $q : P \to M$이 국소 미분동형이고 모든 섬유의 원소가 $r$개인 피복 사상이라 하자. 그러면 $P$의 모든 코호몰로지는 유한차원이고 $\chi(P) = r\,\chi(M)$이다.
4. (홀수 차원) $M$이 콤팩트하고 $m$이 홀수이면 $\chi(M) = 0$이다. 방향이나 연결에 관한 가정은 없다.
5. (값)
   - (i) $n \ge 0$이면 $\chi(\mathbb{S}^n) = 1 + (-1)^n$이다.
   - (ii) $n \ge 1$이면 $n$차원 원환면의 오일러 표수는 $0$이다.
   - (iii) $n \ge 1$이면 $\chi(\mathbb{R}\mathrm{P}^n)$은 $n$이 짝수일 때 $1$, 홀수일 때 $0$이다.
   - (iv) [[cohomology-of-a-finite-quotient|클라인 병]]의 오일러 표수는 $0$이다.
:::

:::english
If every $H^k(M)$ is finite-dimensional, the **Euler characteristic** of $M$ is $\chi(M) = \sum_k (-1)^k \dim H^k(M)$. This applies when $M$ has a finite convex good cover, in particular when $M$ is compact.

1. (Additivity) $\chi$ is invariant under smooth homotopy equivalence. If $M = U \cup V$ with $U$, $V$ open and $U$, $V$, $U \cap V$ have finite-dimensional cohomology, then $\chi(M) = \chi(U) + \chi(V) - \chi(U \cap V)$.
2. (Products) $\chi(M \times N) = \chi(M)\chi(N)$ if $M$ and $N$ have finite convex good covers.
3. (Coverings) If $M$ has a finite convex good cover and $q : P \to M$ is a covering map and a local diffeomorphism whose fibers all have $r$ points, then $\chi(P) = r\chi(M)$.
4. (Odd dimension) A compact manifold of odd dimension has $\chi(M) = 0$, orientable or not.
5. (Values) $\chi(\mathbb{S}^n) = 1 + (-1)^n$. The $n$-torus with $n \ge 1$ has $\chi = 0$. $\chi(\mathbb{R}\mathrm{P}^n)$ is $1$ for even and $0$ for odd $n \ge 1$. The Klein bottle has $\chi = 0$.
:::

## 직관

코호몰로지의 차원 하나하나는 다양체를 자르고 붙일 때 예측하기 어렵게 변합니다. 연결 준동형이 얼마나 큰지에 따라 차원이 달라지기 때문입니다. 그런데 부호를 번갈아 붙여 더하면 연결 준동형의 몫은 이웃한 두 차수에 한 번씩 나타나 지워집니다. 남는 수는 조각의 값만으로 정해집니다. 유한집합의 원소의 개수가 $|A \cup B| = |A| + |B| - |A \cap B|$를 만족하는 것과 같은 모양입니다.

그래서 오일러 표수는 개수처럼 다룰 수 있습니다. 곱의 값은 값의 곱이고, $r$겹으로 덮는 공간의 값은 $r$배입니다. 작은 조각 위에서는 피복이 조각의 복사 $r$개이므로 분명하고, 전체에서는 더하기 공식으로 이어 붙입니다.

홀수 차원에서 $0$이 되는 것은 쌍대 때문입니다. $k$차와 $m - k$차의 차원이 같은데 부호는 반대입니다. 방향을 줄 수 없는 다양체에서는 쌍대가 성립하지 않지만, 방향 두 겹 피복으로 올라가면 값이 두 배가 될 뿐이므로 결론은 그대로입니다.

삼각분할에서 면의 개수로 정한 오일러 지표도 같은 구실을 합니다. 이 강의에서는 두 수를 견주지 않고, 여기의 이름과 기호는 늘 드람 코호몰로지의 것입니다.

## 증명

:::idea
(1)은 마이어–비토리스 완전열, (2)는 퀴네트 공식이다. (3)은 볼록한 좋은 덮개의 귀납에 $q^{-1}(O)$의 오일러 표수를 넣는다. (4)는 방향 두 겹 피복에 쌍대와 (3)을 쓴다.
:::

:::hint
(3)에서 $O$가 볼록 열린집합과 미분동형이면 단일연결이다. 포함사상 $O \to M$을 $P$로 들어올리는 방법은 몇 가지인가?
:::

:::proof
정의에서 말한 유한차원은 볼록한 좋은 덮개의 (5)이다.

**(1).** (i)은 호모토피 불변성의 (4)의 (i)에서, (ii)는 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]의 (7)의 (ii)에서 나온다.

**(2).** 두 다양체의 푸앵카레 다항식에 $x = -1$을 넣으면 오일러 표수이다. [[de-rham-kunneth-formula|드람 코호몰로지의 퀴네트 공식]]의 (3)에 $x = -1$을 넣는다.

**(3).** 열린집합 $O \subseteq M$에 대하여 "$O$와 $q^{-1}(O)$의 모든 코호몰로지가 유한차원이고 $\chi(q^{-1}(O)) = r\,\chi(O)$이다"를 $\mathcal{P}(O)$라 하고 볼록한 좋은 덮개의 (4)를 쓴다. $\mathcal{P}(\emptyset)$은 참이다.

$O$가 $\mathbb{R}^m$의 공집합이 아닌 [[convex-set|볼록]] 열린집합 $C$와 미분동형이라 하자. $C$의 점 $c$로 가는 선분을 따라 줄이면 $C$의 항등사상은 상수 사상과 호모토픽하므로 $C$는 [[contractible-space|축약가능]]하고, 그 항목의 (2)에 의해 $O$는 단일연결이다. 매끄러운 다양체의 (3)의 (iii)에 의해 $O$는 국소 경로연결이다. $p_0 \in O$를 정하고 $q^{-1}(\{p_0\}) = \{u_1, \dots, u_r\}$라 하자. [[lifting-criterion|들어올림 판정법]]의 (4)에 의해 포함사상 $O \to M$의 들어올림 $s_i : O \to P$로서 $s_i(p_0) = u_i$인 것이 하나씩 있다. 곧 $q(s_i(p)) = p$이다.

$q$가 국소 미분동형이고 $s_i$가 연속이므로 각 점 가까이에서 $s_i$는 $q$의 국소 역과 같다. 그러므로 $s_i$는 매끄럽고 $s_i(O)$는 열린집합이며 $s_i : O \to s_i(O)$는 $q$를 역으로 갖는 미분동형이다. $i \ne j$이면 [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)에 의해 $s_i(O) \cap s_j(O) = \emptyset$이다. 만나는 점 $s_i(p) = s_j(p')$이 있으면 $q$를 써서 $p = p'$이고, 한 점에서 같은 들어올림은 모두 같기 때문이다. 따라서 $p \in O$마다 $s_1(p), \dots, s_r(p)$는 $p$ 위의 서로 다른 점 $r$개이고, 섬유의 원소가 $r$개이므로 그것이 전부이다. 그래서 $q^{-1}(O)$는 $O$와 미분동형인 열린집합 $r$개의 서로소 합집합이고 (1)에 의해 $\mathcal{P}(O)$가 참이다.

$\mathcal{P}(O)$, $\mathcal{P}(O')$, $\mathcal{P}(O \cap O')$이 참이면 $q^{-1}$은 합집합, 교집합과 바뀌므로 (1)의 (ii)를 $M$의 열린집합과 $P$의 열린집합에 한 번씩 써서 $\mathcal{P}(O \cup O')$을 얻는다. 그러므로 $\mathcal{P}(M)$이 참이다.

**(4).** $\widetilde M$을 $M$의 [[smooth-orientation-double-cover|방향 두 겹 피복]]이라 하자. 그 항목의 (1)에 의해 $\widetilde M$은 콤팩트하고 방향이 있으며, $\widetilde M \to M$은 국소 미분동형이고 섬유의 원소가 둘인 피복 사상이다. [[de-rham-poincare-duality|드람 코호몰로지의 푸앵카레 쌍대]]의 (3)의 (ii)에 의해 $\chi(\widetilde M) = 0$이고, (3)에 의해 $2\chi(M) = 0$이다.

**(5).** (i)과 (ii)는 [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (1)과 (4)에서 나온다. $n \ge 1$이면 원 $n$개의 곱의 차원의 교대합은 $(1 - 1)^n = 0$이다. (iii)과 (iv)는 유한군으로 나눈 몫의 드람 코호몰로지의 (4)와 (5)이다.
:::

## 예시와 반례

:::example[구면에서 점을 뺀 것]
$r \ge 1$이고 $\mathbb{S}^2$에서 서로 다른 점 $r$개를 뺀 것은 평면에서 점 $r - 1$개를 뺀 것과 미분동형이고, [[de-rham-cohomology-of-spheres|점을 뺀 유클리드 공간]]의 계산에서 $H^0$은 $1$차원, $H^1$은 $r - 1$차원, $H^2$는 $\{0\}$입니다. 그래서 오일러 표수는 $2 - r$입니다. 점 하나를 뺄 때마다 $1$이 줄어듭니다. $r = 2$이면 원기둥이고 값은 원과 같은 $0$입니다.
:::

:::example[실사영공간과 구면]
구면에서 [[real-projective-space-and-grassmannian|실사영공간]]으로 가는 사상은 두 겹 피복입니다. $n$이 짝수이면 $2 = 2 \cdot 1$, 홀수이면 $0 = 2 \cdot 0$이어서 (3)과 (5)가 맞습니다. 짝수 차원에서 (4)와 같은 결론은 없습니다.
:::

:::counterexample[콤팩트가 아닌 홀수 차원]
$\mathbb{R}$의 오일러 표수는 $1$이고 $\mathbb{R}^3$도 $1$입니다. (4)에서 콤팩트라는 가정은 없앨 수 없습니다. 콤팩트가 아니면 $H^k$의 짝은 $H^{m-k}$가 아니라 콤팩트 받침 코호몰로지이기 때문입니다.
:::

:::counterexample[오일러 표수가 같다고 같은 다양체는 아니다]
원환면과 클라인 병의 오일러 표수는 모두 $0$이지만 $H^2$의 차원이 $1$과 $0$으로 다릅니다. 홀수 차원의 콤팩트 다양체는 모두 $0$이므로 이 수로는 전혀 구별되지 않습니다.
:::

## 확인 질문

:::check[콤팩트한 $M$이 자기 자신을 $r \ge 2$겹으로 덮으면, 곧 (3)에서 $P = M$일 수 있으면 $\chi(M)$은 얼마인가?]
$\chi(M) = r\,\chi(M)$이므로 $0$입니다. 원은 $z$를 $z^r$로 보내는 사상으로 자기 자신을 $r$겹으로 덮고, 오일러 표수가 $2$인 $\mathbb{S}^2$에는 이런 사상이 없습니다.
:::

:::check[(1)의 (ii)에서 $M$의 코호몰로지가 유한차원이라는 것만 가정하면 식을 쓸 수 있는가?]
쓸 수 없습니다. $\mathbb{R}^2$에서 첫째 축 위의 정수점을 모두 뺀 열린집합을 $U$, 그 점들을 중심으로 하는 작은 열린 원판의 합집합을 $V$라 하면 $U \cup V = \mathbb{R}^2$이지만 $H^1(U)$와 $H^0(V)$는 유한차원이 아닙니다. 오른쪽의 수가 정의되지 않습니다.
:::
