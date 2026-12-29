---
title: 유한 사영평면의 아크와 오벌
title_en: Arcs and Ovals in a Finite Projective Plane
aliases: [아크, 오벌, 초오벌, 아크의 접선, 아크의 할선, arc, oval, hyperoval, tangent line of an arc, secant line of an arc]
kind: definition
field: geometry
msc: ["51E21", "05B25"]
level: undergrad
summary: 유한 사영평면에서 어느 세 점도 한 직선에 있지 않은 점의 집합을 아크라 한다. 위수가 n이면 아크의 점은 많아야 n+2개이고, n이 홀수이면 많아야 n+1개이다. 점이 n+1개인 아크가 오벌, n+2개인 아크가 초오벌이다.
proof: full
requires: [set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, even-and-odd, well-ordering-principle, counting-by-fibres, double-counting, sum-over-a-finite-set, finite-projective-plane, field, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation]
sources:
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "1절 Conics and ovals in a projective plane, Definition 9와 Proposition 10, p.6–7; 접선의 정의, p.4"
    checked: original
    note: "Definition 9 는 어떤 직선과도 많아야 두 점에서 만나는 집합을 oval 이라 하고 점의 개수를 정하지 않는다. 이 항목은 그것을 아크라 하고, 오벌은 점이 n + 1 개인 것으로 한정한다. Proposition 10 이 (3)의 두 한계이다. 출처는 oval 의 한 점을 지나는 직선으로 q + 2 라는 한계를 얻고, 점이 q + 2 개일 때 바깥의 한 점을 지나는 직선들이 oval 을 둘씩 나눈다는 것에서 q 가 짝수임을 얻는다. (3)의 증명도 같은 길이고, 이 항목은 그 셈을 점의 개수가 m 인 아크에 대한 (2)로 먼저 적는다. 출처는 바깥의 점이 있다는 것을 따로 말하지 않는다. '삼각형과 한 점으로 된 오벌'에 나오는 세 직선 x + y = 0, x + z = 0, y + z = 0 은 p.9 의 Example 14 에도 나온다. 이 예의 네 점 (1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1) 은 p.2 에서 사영평면의 공리를 확인할 때 쓰는 네 점과 같다. p.4 는 다양체와 한 점에서만 만나는 직선을 접선이라 하고, 이 항목의 접선도 같은 뜻이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.5절 Codes and finite geometries, Theorem 1.10 뒤의 문단, p.19"
    checked: original
    note: "짝수 위수의 사영평면에서 어느 셋도 한 직선에 있지 않은 n + 2 개의 점을 hyperoval 이라 하고, 이것을 그냥 oval 이라 부르는 책도 있다고 적는다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Introduction to finite projective planes and combinatorial designs, Example 1.1, p.7"
    checked: original
    note: "점 1, …, 7 의 파노 평면을 블록 일곱 개로 적는다. 번호에서 1 을 빼면 '점이 일곱 개인 평면의 오벌과 초오벌'의 직선 일곱 개와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
교집합과 차집합은 [[set-operations|집합 연산]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $n$이 $2$ 이상인 자연수이고 $(X, \mathcal{L})$이 위수 $n$인 [[finite-projective-plane|유한 사영평면]]이라 하자. 점, 직선, 지난다는 말과 $\mathcal{L}_x$는 그 항목의 것이다.

**아크.** $X$의 부분집합 $K$가 **아크**(arc)인 것은 정확히 $K$의 서로 다른 어느 세 점도 한 직선에 함께 속하지 않을 때이다. 원소가 두 개 이하인 부분집합은 모두 아크이다.

**오벌과 초오벌.** 원소가 $n + 1$개인 아크를 **오벌**(oval), 원소가 $n + 2$개인 아크를 **초오벌**(hyperoval)이라 한다.

**접선과 할선.** $K$가 아크이고 $L \in \mathcal{L}$이라 하자. $|L \cap K| = 1$이면 $L$을 $K$의 **접선**(tangent line)이라 하고, $L \cap K = \{P\}$이면 $L$을 $P$에서 $K$의 접선이라 한다. $|L \cap K| = 2$이면 $L$을 $K$의 **할선**(secant line)이라 한다.

다음이 성립한다. (2)–(4)에서 $K$는 아크이고 $m = |K|$이다.

1. (직선마다 세기) $X$의 부분집합 $K$가 아크인 것은 정확히 모든 $L \in \mathcal{L}$에서 $|L \cap K| \le 2$일 때이다. 아크의 부분집합은 아크이다.
2. (한 점을 지나는 접선과 할선) $Q \in X$라 하자.
   - (i) $Q \in K$이면 $Q$를 지나는 할선은 $m - 1$개이고, $Q$를 지나는 접선, 곧 $Q$에서의 접선은 $n + 2 - m$개이다.
   - (ii) $Q \notin K$이고 $Q$를 지나는 할선이 $s$개, 접선이 $t$개이면 $2s + t = m$이다.
3. (점의 개수의 한계) $m \le n + 2$이다. $K$가 초오벌이면 $K$의 접선은 없고, 따라서 모든 직선은 $K$와 만나지 않거나 정확히 두 점에서 만난다. 초오벌이 있으면 $n$은 짝수이다. 따라서 $n$이 홀수이면 $m \le n + 1$이다.
4. (모든 접선과 할선) $K$의 할선이 $\sigma$개, 접선이 $\tau$개이면 $2\sigma = m(m - 1)$이고 $\tau = m(n + 2 - m)$이다.
5. (체 위의 사영평면) $k$가 원소가 $q$개인 [[field|체]]라 하자. [[projective-plane-over-a-field|체 위의 사영평면]] $\mathbb{P}^2(k)$는 [[lines-in-the-projective-plane|사영평면의 직선]]의 (9)에 의해 위수 $q$인 유한 사영평면이고, $\mathbb{P}^2(k)$의 아크, 오벌, 초오벌은 이 평면의 것이다. $M \in GL_3(k)$이고 $K \subseteq \mathbb{P}^2(k)$라 하자. $MP$, $MK$, $M\ell$은 [[projective-transformation|사영변환]]의 것이다. 그러면 $|MK| = |K|$이고, 모든 직선 $\ell$에서 $|M\ell \cap MK| = |\ell \cap K|$이다. 따라서 $K$가 아크인 것은 정확히 $MK$가 아크일 때이고, 오벌과 초오벌도 그렇다. $K$가 아크이면, $\ell$이 $P$에서 $K$의 접선인 것은 정확히 $M\ell$이 $MP$에서 $MK$의 접선일 때이고, $\ell$이 $K$의 할선인 것은 정확히 $M\ell$이 $MK$의 할선일 때이다.
:::

:::english
Let $n \ge 2$ be a natural number and let $(X, \mathcal{L})$ be a finite projective plane of order $n$.

**Arcs.** A subset $K$ of $X$ is an **arc** if and only if no three distinct points of $K$ belong to a common line. Every subset with at most two elements is an arc.

**Ovals and hyperovals.** An arc with $n + 1$ elements is called an **oval**, and an arc with $n + 2$ elements is called a **hyperoval**.

**Tangents and secants.** Let $K$ be an arc and $L \in \mathcal{L}$. If $|L \cap K| = 1$ then $L$ is called a **tangent line** of $K$, and if $L \cap K = \{P\}$ then $L$ is called a tangent of $K$ at $P$. If $|L \cap K| = 2$ then $L$ is called a **secant line** of $K$.

The following hold. In (2)–(4), $K$ is an arc and $m = |K|$.

1. (Counting on lines) A subset $K$ of $X$ is an arc if and only if $|L \cap K| \le 2$ for every $L \in \mathcal{L}$. Every subset of an arc is an arc.
2. (Tangents and secants through a point) Let $Q \in X$.
   - (i) If $Q \in K$, there are $m - 1$ secants through $Q$ and $n + 2 - m$ tangents through $Q$, that is, tangents at $Q$.
   - (ii) If $Q \notin K$ and there are $s$ secants and $t$ tangents through $Q$, then $2s + t = m$.
3. (Bound on the number of points) $m \le n + 2$. If $K$ is a hyperoval, then $K$ has no tangent, and hence every line either misses $K$ or meets it in exactly two points. If a hyperoval exists, then $n$ is even. Hence $m \le n + 1$ if $n$ is odd.
4. (All tangents and secants) If $K$ has $\sigma$ secants and $\tau$ tangents, then $2\sigma = m(m - 1)$ and $\tau = m(n + 2 - m)$.
5. (Planes over a field) Let $k$ be a field with $q$ elements. The projective plane $\mathbb{P}^2(k)$ is a finite projective plane of order $q$, and arcs, ovals and hyperovals of $\mathbb{P}^2(k)$ are those of this plane. Let $M \in GL_3(k)$ and $K \subseteq \mathbb{P}^2(k)$. Then $|MK| = |K|$, and $|M\ell \cap MK| = |\ell \cap K|$ for every line $\ell$. Hence $K$ is an arc if and only if $MK$ is an arc, and likewise for ovals and hyperovals. If $K$ is an arc, then $\ell$ is a tangent of $K$ at $P$ if and only if $M\ell$ is a tangent of $MK$ at $MP$, and $\ell$ is a secant of $K$ if and only if $M\ell$ is a secant of $MK$.
:::

## 직관

원은 어떤 직선과도 많아야 두 점에서 만납니다. 아크는 이 성질 하나만 남긴 것입니다. 유한 사영평면에는 거리도 중심도 없지만, 직선과 몇 점에서 만나는지는 셀 수 있습니다. 직선과 한 점에서 만나면 접선, 두 점에서 만나면 할선이라 부르는 것도 원의 말을 그대로 옮긴 것입니다.

점을 얼마나 많이 모을 수 있을까요? 아크의 점 $Q$에 서서 둘러본다고 합시다. $Q$를 지나는 직선은 $n + 1$개이고, 직선 하나에서는 아크의 다른 점이 많아야 하나 보입니다. 그래서 다른 점은 많아야 $n + 1$개이고 모두 $n + 2$개를 넘지 못합니다. $n + 2$개를 꽉 채우면 $Q$에서 어느 쪽을 보아도 다른 점이 하나씩 있어 접선이 없습니다.

이때 아크 밖의 점에 서면 (3)의 홀짝이 나옵니다. 밖의 점을 지나는 직선마다 아크의 점이 둘씩 보이거나 하나도 보이지 않으므로, 아크의 점은 둘씩 짝지어집니다. 따라서 $n + 2$는 짝수입니다. 위수가 홀수이면 꽉 찬 아크가 없고, 그다음으로 큰 $n + 1$개가 한계가 됩니다.

오벌이라는 말을 점의 개수를 정하지 않고 쓰는 글도 있습니다. 이 사이트에서는 점이 $n + 1$개일 때만 오벌이라 합니다.

## 증명

:::idea
한 점을 지나는 직선마다 아크의 점을 나누어 센다. 아크의 점에서 세면 개수의 한계가 나오고, 아크 밖의 점에서 세면 홀짝이 나온다.
:::

:::hint
$Q \in K$일 때 $K - \{Q\}$의 점 $R$에 $Q$와 $R$을 지나는 직선을 대응시키세요. 두 점이 같은 직선으로 갈 수 있습니까?
:::

:::hint
초오벌에는 접선이 없습니다. 초오벌 밖의 점 하나를 지나는 직선들이 초오벌의 점을 어떻게 나눕니까?
:::

:::proof
$X$는 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $K$와 $L \cap K$도 [[finite-set|유한집합]]이다. 정수의 계산에는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다. 서로 다른 두 점 $Q$, $R$을 지나는 하나뿐인 직선을 $QR$로 쓴다.

**(1)의 증명.** 어떤 직선이 $K$의 서로 다른 세 점을 지나는 것은 정확히 $|L \cap K| \ge 3$인 $L \in \mathcal{L}$이 있을 때이다. 따라서 첫 문장이 성립한다. $K' \subseteq K$이면 $K'$의 서로 다른 세 점은 $K$의 서로 다른 세 점이므로 둘째 문장이 성립한다.

**(2)의 (i)의 증명.** $K - \{Q\}$는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 원소가 $m - 1$개이다. $R \in K - \{Q\}$를 직선 $QR$로 보내는 함수 $K - \{Q\} \to \mathcal{L}_Q$를 생각한다. $R \ne R'$이고 $QR = QR'$이면 이 직선이 $K$의 서로 다른 세 점 $Q$, $R$, $R'$을 지나므로 모순이다. 따라서 이 함수는 단사이다. 그 상은 $Q$를 지나는 할선 전체이다. 직선 $QR$은 $Q$와 $R$을 지나므로 (1)에 의해 할선이고, $Q$를 지나는 할선은 $Q$가 아닌 $K$의 점 $R$을 지나므로 $QR$이다. [[image-of-finite-set|유한집합의 상]]의 2에 의해 $Q$를 지나는 할선은 $m - 1$개이다. $Q$를 지나는 직선은 $K$와 적어도 한 점 $Q$에서 만나므로 (1)에 의해 접선이거나 할선이다. 유한 사영평면의 (2)에 의해 $|\mathcal{L}_Q| = n + 1$이므로 접선은 $(n + 1) - (m - 1) = n + 2 - m$개이다.

**(2)의 (ii)의 증명.** $R \in K$를 직선 $QR$로 보내는 함수 $K \to \mathcal{L}_Q$를 생각한다. $L \in \mathcal{L}_Q$ 위의 섬유는 $L \cap K$이다. $R \in L \cap K$이면 $L$이 $Q$와 $R$을 지나므로 $L = QR$이기 때문이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $m$은 $L \in \mathcal{L}_Q$에 대한 $|L \cap K|$의 합이다. (1)에 의해 이 값은 할선에서 $2$, 접선에서 $1$, 나머지 직선에서 $0$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)과 (4)의 (iv)에 의해 합은 $2s + t$이다.

**(3)의 증명.** $m = 0$이면 $m \le n + 2$이다. $m \ge 1$이면 $Q \in K$가 있고, (2)의 (i)의 접선의 개수 $n + 2 - m$이 $0$ 이상이므로 $m \le n + 2$이다.

$K$가 초오벌이라 하자. $m = n + 2$이므로 (2)의 (i)에 의해 $K$의 어느 점에서도 접선이 없다. 접선은 $K$의 어떤 점에서의 접선이므로 $K$의 접선은 없고, (1)에 의해 모든 직선에서 $|L \cap K|$는 $0$이거나 $2$이다. $n \ge 2$이므로
$$
\begin{aligned}
&(n^2 + n + 1) - (n + 2) \\
&\quad = n^2 - 1 > 0
\end{aligned}
$$
이고 $K \ne X$이다. $Q \in X - K$를 잡으면 $Q$를 지나는 접선이 없으므로 (2)의 (ii)에 의해 $n + 2 = 2s$인 정수 $s$가 있다. $n = 2(s - 1)$은 짝수이다. [[even-and-odd|짝수와 홀수]]의 진술에 의해 홀수이면서 짝수인 정수는 없으므로, $n$이 홀수이면 $m \ne n + 2$이고 $m \le n + 1$이다.

**(4)의 증명.** 접선 $L$에서 $L \cap K$는 원소가 하나이고 $K$의 점마다 그 점을 지나는 접선은 (2)의 (i)에 의해 $n + 2 - m$개이다. $K$의 점과 그 점을 지나는 접선의 쌍을 두 가지로 세면 [[double-counting|두 가지로 세기]]의 (5)에 의해 $m(n + 2 - m) = \tau \cdot 1$이다. 할선 $L$에서 $L \cap K$는 원소가 둘이고 $K$의 점마다 그 점을 지나는 할선은 $m - 1$개이므로, 같은 방법으로 $m(m - 1) = \sigma \cdot 2$이다.

**(5)의 증명.** $M$이 정하는 사영변환은 사영변환의 (1)에 의해 전단사이다. 유한집합의 상의 2에 의해 $|MK| = |K|$이다. 사영변환의 (3)의 (i)에 의해 $M\ell$은 직선이고, 점 $P$가 $\ell$ 위에 있는 것은 정확히 $MP$가 $M\ell$ 위에 있을 때이다. 단사이므로 $P \in K$인 것은 정확히 $MP \in MK$일 때이고, 따라서 $M\ell \cap MK = M(\ell \cap K)$이다. 다시 유한집합의 상의 2에 의해 $|M\ell \cap MK| = |\ell \cap K|$이다. $\ell' = M(M^{-1}\ell')$이므로 모든 직선은 $M\ell$의 꼴이다. 그러므로 (1)에 의해 $K$가 아크인 것은 정확히 $MK$가 아크일 때이고, 개수가 같으므로 오벌과 초오벌도 그렇다. $\ell \cap K = \{P\}$인 것은 정확히 $M\ell \cap MK = \{MP\}$일 때이고, $|\ell \cap K| = 2$인 것은 정확히 $|M\ell \cap MK| = 2$일 때이므로 접선과 할선에 관한 말이 성립한다.
:::

## 예시와 반례

:::example[점이 일곱 개인 평면의 오벌과 초오벌]
$X = \{0, 1, \dots, 6\}$이고 직선이 $\{0, 1, 3\}$, $\{1, 2, 4\}$, $\{2, 3, 5\}$, $\{3, 4, 6\}$, $\{0, 4, 5\}$, $\{1, 5, 6\}$, $\{0, 2, 6\}$인 위수 $2$의 평면을 봅시다. $K = \{0, 1, 2\}$는 어느 직선에도 통째로 들어 있지 않으므로 아크이고, 점이 $2 + 1$개이므로 오벌입니다. 할선은 $\{0, 1, 3\}$, $\{1, 2, 4\}$, $\{0, 2, 6\}$의 세 개이고, 접선은 $0$에서 $\{0, 4, 5\}$, $1$에서 $\{1, 5, 6\}$, $2$에서 $\{2, 3, 5\}$입니다. 남은 직선 $\{3, 4, 6\}$은 $K$와 만나지 않습니다. 개수는 (4)의 $2\sigma = 3 \cdot 2$, $\tau = 3 \cdot 1$과 맞습니다.

세 접선은 모두 점 $5$를 지납니다. $5$를 더한 $\{0, 1, 2, 5\}$는 초오벌입니다. 직선마다 이 집합의 점을 세면 $\{3, 4, 6\}$에는 없고 나머지 여섯 직선에는 두 개씩 있습니다.
:::

:::example[삼각형과 한 점으로 된 오벌]
$\mathbb{P}^2(\mathbb{Z}_3)$에서 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[1 : 1 : 1]$을 봅시다. 세 점의 대표를 행으로 하는 행렬식은 어느 셋을 골라도 $1$이거나 $-1$이므로, 사영평면의 직선의 (5)에 의해 어느 세 점도 한 직선 위에 있지 않습니다. 위수가 $3$이고 점이 $4$개이므로 오벌입니다. (2)의 (i)에 의해 점마다 접선이 하나씩 있고, 차례로 $y + z = 0$, $x + z = 0$, $x + y = 0$, $x + y + z = 0$입니다. 예컨대 $y + z = 0$에 네 점을 넣으면 값이 $0$, $1$, $1$, $2$이므로 첫 점만 지납니다.
:::

:::counterexample[위수 2에서 n + 2개인 아크]
"아크의 점은 많아야 $n + 1$개"라는 말은 $n$이 홀수일 때의 것입니다. 첫 예의 $\{0, 1, 2, 5\}$는 위수가 $2$인 평면의 아크이고 점이 $4 = n + 2$개입니다. (3)의 증명에서 홀짝이 쓰인 곳은 초오벌 밖의 점에서 센 등식 $n + 2 = 2s$입니다. 밖의 점 $3$을 지나는 직선은 $\{0, 1, 3\}$, $\{2, 3, 5\}$, $\{3, 4, 6\}$이고, 이 직선들은 네 점을 $\{0, 1\}$과 $\{2, 5\}$로 나눕니다.
:::

## 확인 질문

:::check[위수가 5인 평면에 점이 네 개인 아크가 있으면, 이 아크와 만나지 않는 직선은 몇 개입니까?]
$n = 5$, $m = 4$이므로 (4)에 의해 할선은 $4 \cdot 3 / 2 = 6$개, 접선은 $4 \cdot (7 - 4) = 12$개입니다. 직선은 모두 $5^2 + 5 + 1 = 31$개이므로 만나지 않는 직선은 $31 - 18 = 13$개입니다. 아크가 어떤 네 점인지와 무관합니다.
:::

:::check[위수가 3인 평면의 오벌에 평면의 다른 점 하나를 더하면 다시 아크가 될 수 있습니까?]
될 수 없습니다. 더하면 점이 $5 = n + 2$개가 되는데 $n = 3$은 홀수이므로 (3)에 어긋납니다. 어느 점을 더하든 그 점을 지나는 할선이 있습니다.
:::
