---
title: 아핀평면과 사영평면
title_en: Affine Planes and Projective Planes
aliases: [무한원직선 더하기, 아핀평면의 사영 완비화, 사영평면에서 직선 빼기, projective completion of an affine plane, line at infinity]
kind: theorem
field: geometry
msc: ["51E15", "05B05"]
level: undergrad
summary: 위수 n인 유한 사영평면에서 직선 하나와 그 점들을 빼면 위수 n인 아핀평면이 되고, 아핀평면의 평행류마다 점을 하나씩 더하면 위수 n인 사영평면이 된다. 따라서 두 평면은 같은 위수에서 존재한다.
proof: full
requires: [set-operations, number-of-elements-is-unique, disjoint-union-count, injective-surjective-bijective, function, cartesian-product, prime-number, field, finite-projective-plane, finite-projective-plane-examples, projective-plane-over-a-field, lines-in-the-projective-plane, finite-affine-plane]
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.3절 Symmetric Designs and Projective Planes, Example 18.2 와 그 뒤의 문단, p.195–196; Remark 18.3, p.197; 18.1절, Example 18.1, p.189"
    checked: original
    note: "사영평면에서 직선 하나와 그 점을 모두 빼면 같은 위수의 아핀평면이 되고, 평행한 직선들에 같은 점을 하나씩 더하고 더한 점 전체를 새 직선으로 하면 사영평면이 된다고 적는다. (1)과 (2)이고, 출처는 증명을 적지 않는다. Remark 18.3 은 위수 6, 14, 21, 22 의 사영평면이 없다는 것이다. (4)의 (iii)에 해당한다. Example 18.1 의 블록 13개는 {1, 2, 4, 10} 을 법 13 으로 옮긴 것들이고, 예시 '위수가 3인 사영평면에서 직선 빼기'의 평면과 번호만 다르다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, Remark 1.1, p.8"
    checked: original
    note: "위수가 소수의 거듭제곱이면 아핀평면과 사영평면이 모두 있다고 적고, 브루크–라이저 정리를 사영평면의 위수에 대해 적는다. (4)의 (ii)와 (iii)에 관련된다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Example A.0.2 와 그 뒤 pp.A-3–A-4; 2.2절, Corollary 2.2.3 과 Example 2.2.1, p.41"
    checked: original
    note: "평행류마다 점을 하나씩 더하고 더한 점을 모두 지나는 직선을 하나 더해 사영평면을 만들고, 거꾸로 직선 하나와 그 점을 빼서 아핀평면을 얻는다. (1)과 (2)이고, 점과 직선의 행렬로 적는다. Example A.0.2 는 위수 2 인 아핀평면이 일곱 점의 사영평면에 들어 있는 것을 무한원직선과 함께 적는다. 예시 '점이 네 개인 평면에 세 점 더하기'와 같은 평면이다. p.41 은 6, 14, 21, 22 가 사영평면의 위수가 아니라는 것을 두 제곱수의 합으로 얻는다. (4)의 (iii)이다."
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "머리말의 Definition 1 뒤의 두 문단, p.2"
    checked: original
    note: "2차원 벡터공간에 무한원점을 더해 사영평면을 만들 수 있고, 평행한 직선들이 무한원점 하나에서 만나며 무한원점이 모두 한 직선에 있다고 적는다. (2)와 (5)이고, 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 $2$ 이상인 자연수라 하자. 위수 $n$인 유한 사영평면은 [[finite-projective-plane|유한 사영평면]]의 것이고, 위수 $n$인 유한 아핀평면, 평행, 평행류는 [[finite-affine-plane|유한 아핀평면]]의 것이다. 다음이 성립한다.

1. (직선 하나 빼기) $(Y, \mathcal{M})$이 위수 $n$인 유한 사영평면이고 $M \in \mathcal{M}$이라 하자. $X = Y - M$이라 하고 $\mathcal{L} = \{L - M : L \in \mathcal{M},\ L \ne M\}$이라 하자. 그러면 $(X, \mathcal{L})$은 위수 $n$인 유한 아핀평면이다. 서로 다른 $L$에서 얻은 $L - M$은 서로 다르고, $M$과 다른 $L, L' \in \mathcal{M}$에 대하여 $L - M$과 $L' - M$이 평행한 것은 정확히 $L \cap M = L' \cap M$일 때이다.
2. (평행류마다 점 더하기) $(X, \mathcal{L})$이 위수 $n$인 유한 아핀평면이고 $\Pi$가 평행류 전체의 집합이라 하자. $M$이 $X \cap M = \emptyset$인 집합이고 $\theta : \Pi \to M$이 전단사라 하자. $L \in \mathcal{L}$의 평행류를 $[L]$로 쓰고 $L^{+} = L \cup \{\theta([L])\}$이라 하자. $Y = X \cup M$이고 $\mathcal{M} = \{L^{+} : L \in \mathcal{L}\} \cup \{M\}$이면 $(Y, \mathcal{M})$은 위수 $n$인 유한 사영평면이다. $M$의 원소를 **무한원점**, $M$을 **무한원직선**(line at infinity)이라 한다.
3. (서로 되돌리기)
   - (i) (2)의 $(Y, \mathcal{M})$에서 직선 $M$을 (1)처럼 빼면 처음의 $(X, \mathcal{L})$이 된다.
   - (ii) (1)의 $(X, \mathcal{L})$에서, 직선 $L - M$의 평행류를 $L \cap M$의 하나뿐인 원소로 보내는 함수 $\theta : \Pi \to M$이 정해지고 전단사이다. 이 $\theta$로 (2)를 하면 처음의 $(Y, \mathcal{M})$이 된다.
4. (위수)
   - (i) 위수 $n$인 유한 아핀평면이 있는 것은 정확히 위수 $n$인 유한 사영평면이 있을 때이다.
   - (ii) $p$가 [[prime-number|소수]]이고 $r$이 자연수이면 위수 $p^r$인 유한 아핀평면이 있다.
   - (iii) $n$이 $6$, $14$, $21$, $22$ 가운데 하나이면 위수 $n$인 유한 아핀평면은 없다.
5. (유한체 위에서) $F$가 유한한 [[field|체]]이고 $\ell$이 $\mathbb{P}^2(F)$의 직선 $z = 0$이라 하자. $(x, y)$를 $[x : y : 1]$로 보내는 함수는 $F^2$에서 $\mathbb{P}^2(F) - \ell$로의 전단사이고, 유한 아핀평면의 (5)의 직선 전체를 $\mathbb{P}^2(F)$에서 $\ell$을 빼서 얻은 아핀평면의 직선 전체로 옮긴다.
:::

:::english
Let $n \ge 2$ be a natural number. The following hold.

1. (Removing a line) Let $(Y, \mathcal{M})$ be a finite projective plane of order $n$ and let $M \in \mathcal{M}$. Put $X = Y - M$ and $\mathcal{L} = \{L - M : L \in \mathcal{M},\ L \ne M\}$. Then $(X, \mathcal{L})$ is a finite affine plane of order $n$. Distinct lines $L$ give distinct sets $L - M$, and for $L, L' \in \mathcal{M}$ different from $M$, the lines $L - M$ and $L' - M$ are parallel if and only if $L \cap M = L' \cap M$.
2. (Adding a point to each parallel class) Let $(X, \mathcal{L})$ be a finite affine plane of order $n$ and let $\Pi$ be the set of its parallel classes. Let $M$ be a set with $X \cap M = \emptyset$ and let $\theta : \Pi \to M$ be a bijection. Write $[L]$ for the parallel class of $L \in \mathcal{L}$ and put $L^{+} = L \cup \{\theta([L])\}$. If $Y = X \cup M$ and $\mathcal{M} = \{L^{+} : L \in \mathcal{L}\} \cup \{M\}$, then $(Y, \mathcal{M})$ is a finite projective plane of order $n$. The elements of $M$ are called **points at infinity** and $M$ is called the **line at infinity**.
3. (Inverse constructions)
   - (i) Removing the line $M$ from the plane $(Y, \mathcal{M})$ of (2) as in (1) gives back $(X, \mathcal{L})$.
   - (ii) For the plane $(X, \mathcal{L})$ of (1), sending the parallel class of $L - M$ to the only element of $L \cap M$ gives a well-defined bijection $\theta : \Pi \to M$. Applying (2) with this $\theta$ gives back $(Y, \mathcal{M})$.
4. (Orders)
   - (i) A finite affine plane of order $n$ exists if and only if a finite projective plane of order $n$ exists.
   - (ii) If $p$ is a prime and $r$ is a natural number, there is a finite affine plane of order $p^r$.
   - (iii) If $n$ is one of $6$, $14$, $21$, $22$, there is no finite affine plane of order $n$.
5. (Over finite fields) Let $F$ be a finite field and let $\ell$ be the line $z = 0$ of $\mathbb{P}^2(F)$. The map sending $(x, y)$ to $[x : y : 1]$ is a bijection from $F^2$ to $\mathbb{P}^2(F) - \ell$, and it carries the set of lines of the affine plane $F^2$ onto the set of lines of the affine plane obtained from $\mathbb{P}^2(F)$ by removing $\ell$.
:::

## 직관

곧게 뻗은 철길의 두 레일은 평행하지만, 그림에서는 지평선 위의 한 점에서 만납니다. 방향이 다른 철길은 지평선의 다른 점으로 갑니다. 아핀평면의 평행류마다 점을 하나씩 만들어 그 방향의 직선에 모두 붙이는 것이 이 그림과 같습니다. 새로 만든 점들을 모은 지평선도 직선 하나로 칩니다.

개수도 맞습니다. 점은 $n^2$개에 평행류의 개수 $n + 1$을 더해 $n^2 + n + 1$개가 되고, 직선마다 점이 하나씩 늘어 $n + 1$개가 됩니다. 만나지 않던 두 직선은 평행했으므로 이제 새 점에서 만나고, 만나던 두 직선은 평행류가 달라 새 점을 함께 갖지 않습니다. 그래서 모든 두 직선이 한 점에서 만납니다.

반대로 사영평면에서는 특별한 직선이 따로 없습니다. 아무 직선이나 하나를 지평선으로 정해 지우면 그 직선의 한 점에서 만나던 직선들이 평행해집니다. 어느 직선을 지워도 얻는 아핀평면의 위수는 같습니다.

## 증명

:::idea
정의의 세 조건을 하나씩 센다. 핵심은 새 점 $\theta(\pi)$와 원래의 점 $x$를 함께 지나는 직선이 평행류 $\pi$에서 $x$를 지나는 하나뿐인 직선이라는 것이다.
:::

:::hint
(2)에서 서로 다른 두 점이 둘 다 $X$에 있을 때, 하나만 $X$에 있을 때, 둘 다 $M$에 있을 때로 나누어 보세요.
:::

:::hint
(4)의 (i)에서 (2)를 쓰려면 $X$와 겹치지 않는 $M$이 있어야 합니다. $X$ 대신 $X \times \{0\}$을 쓰면 어떻습니까?
:::

:::proof
**(1)의 증명.** [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $|X| = (n^2 + n + 1) - (n + 1) = n^2$이다. $L \in \mathcal{M}$이고 $L \ne M$이면 유한 사영평면의 (4)에 의해 $L \cap M$의 원소가 하나이므로 $|L - M| = n$이다. $x, y \in X$가 서로 다르면 둘을 지나는 $L \in \mathcal{M}$이 하나 있고, $x \notin M$이므로 $L \ne M$이다. 그러면 $L - M$은 $x$와 $y$를 지난다. $L' - M$도 두 점을 지나면 $L'$이 두 점을 지나므로 $L' = L$이다. 따라서 $(X, \mathcal{L})$은 위수 $n$인 유한 아핀평면이다.

$L - M = L' - M$이면 이 집합에 서로 다른 두 점이 있으므로 $L = L'$이다. $L \ne L'$이라 하자. $L$과 $L'$은 정확히 한 점 $z$에서 만난다. $L - M$과 $L' - M$이 평행한 것은 정확히 두 집합이 만나지 않을 때, 곧 $z \in M$일 때이다. $z \in M$이면 $L \cap M = \{z\} = L' \cap M$이다. 거꾸로 $L \cap M = L' \cap M$이면 그 원소는 $L$과 $L'$이 만나는 점이므로 $z \in M$이다. $L = L'$일 때는 두 쪽이 모두 참이다.

**(2)의 증명.** 유한 아핀평면의 (4)에 의해 $|\Pi| = n + 1$이므로 $|M| = n + 1$이고, $|Y| = n^2 + n + 1$이다. $L \in \mathcal{L}$이면 $\theta([L]) \notin X$이므로 $|L^{+}| = n + 1$이다. 서로 다른 두 점 $x, y \in Y$를 지나는 직선이 $\mathcal{M}$에 하나뿐임을 보이자.

- $x, y \in X$이면 $M$은 두 점을 지나지 않는다. $L^{+}$이 두 점을 지나는 것은 정확히 $L$이 두 점을 지날 때이고, 그런 $L$은 하나이다.
- $x \in X$이고 $y = \theta(\pi) \in M$이면 $M$은 $x$를 지나지 않는다. $L^{+}$이 두 점을 지나는 것은 정확히 $x \in L$이고 $[L] = \pi$일 때이다. 유한 아핀평면의 (4)에 의해 그런 $L$은 하나이다.
- $x, y \in M$이면 $M$이 두 점을 지난다. $L^{+} \cap M = \{\theta([L])\}$이므로 $L^{+}$은 두 점을 함께 지나지 않는다.

따라서 $(Y, \mathcal{M})$은 위수 $n$인 유한 사영평면이다.

**(3)의 증명.** (i) $Y - M = X$이고 $L^{+} - M = L$이다. $L^{+}$은 $X$의 점을 가지므로 $M$과 다르다. 따라서 $\mathcal{M}$에서 $M$ 아닌 직선으로 만든 $L^{+} - M$ 전체가 $\mathcal{L}$이다.

(ii) (1)에 의해 $L - M$과 $L' - M$이 평행한 것은 정확히 $L \cap M = L' \cap M$일 때이므로, $\theta$는 정해지고 단사이다. $z \in M$이면 유한 사영평면의 (2)에 의해 $z$를 지나고 $M$과 다른 직선 $L$이 있고 $L \cap M = \{z\}$이므로 $\theta$는 전사이다. $(L - M)^{+} = (L - M) \cup (L \cap M) = L$이고 $X \cup M = Y$이므로 (2)가 주는 것은 $(Y, \mathcal{M})$이다.

**(4)의 증명.** (i) 위수 $n$인 유한 사영평면에는 서로 다른 두 점과 그것을 지나는 직선이 있으므로 (1)에 의해 위수 $n$인 유한 아핀평면이 있다. 거꾸로 $(X_0, \mathcal{L}_0)$이 위수 $n$인 유한 아핀평면이라 하자. $X = X_0 \times \{0\}$이라 하고 $\mathcal{L} = \{L \times \{0\} : L \in \mathcal{L}_0\}$이라 하면, $x$를 $(x, 0)$으로 보내는 전단사로 점의 이름을 바꾼 것이므로 (가), (나), (다)가 그대로 성립하고 $(X, \mathcal{L})$은 위수 $n$인 유한 아핀평면이다. 그 평행류 전체의 집합을 $\Pi$라 하고 $M = \Pi \times \{1\}$, $\theta(\pi) = (\pi, 1)$이라 하자. 둘째 성분이 다르므로 $X \cap M = \emptyset$이고, (2)에 의해 위수 $n$인 유한 사영평면이 있다.

(ii) [[finite-projective-plane-examples|유한 사영평면의 예]]의 (3)에 의해 위수 $p^r$인 유한 사영평면이 있으므로 (i)에서 나온다.

(iii) 같은 항목의 (4)의 (ii)에 의해 그 위수의 유한 사영평면이 없으므로 (i)에서 나온다.

**(5)의 증명.** [[projective-plane-over-a-field|체 위의 사영평면]]의 (3)의 (i)에 의해 이 함수는 단사이고 상은 셋째 좌표가 $0$이 아닌 점 전체, 곧 $\mathbb{P}^2(F) - \ell$이다. $\{(c, y) : y \in F\}$의 상은 직선 $x - cz = 0$에서 $\ell$의 점을 뺀 것이고, $\{(x, mx + b) : x \in F\}$의 상은 직선 $mx - y + bz = 0$에서 $\ell$의 점을 뺀 것이다. 두 직선은 $\ell$이 아니다. $\ell$이 아닌 직선 $ux + vy + wz = 0$은 $(u, v) \ne (0, 0)$이다. $v \ne 0$이면 계수를 $-v^{-1}$배 하여 $mx - y + bz = 0$의 꼴로, $v = 0$이면 $u^{-1}$배 하여 $x - cz = 0$의 꼴로 적을 수 있다. 따라서 $F^2$의 직선 전체는 $\ell$이 아닌 직선에서 $\ell$의 점을 뺀 것 전체로 옮겨진다. [[lines-in-the-projective-plane|사영평면의 직선]]의 (9)에 의해 $\mathbb{P}^2(F)$는 유한 사영평면이므로 뒤의 것은 (1)의 아핀평면의 직선 전체이다.
:::

## 예시와 반례

:::example[점이 네 개인 평면에 세 점 더하기]
$X = \{1, 2, 3, 4\}$이고 원소가 두 개인 부분집합 여섯 개가 직선인 아핀평면의 평행류는 셋입니다. $\{1, 2\}$와 $\{3, 4\}$에 $a$를, $\{1, 3\}$과 $\{2, 4\}$에 $b$를, $\{1, 4\}$와 $\{2, 3\}$에 $c$를 더하면 직선 $\{1, 2, a\}$, $\{3, 4, a\}$, $\{1, 3, b\}$, $\{2, 4, b\}$, $\{1, 4, c\}$, $\{2, 3, c\}$를 얻습니다. 여기에 $\{a, b, c\}$를 더한 일곱 직선이 점이 일곱 개인 위수 $2$의 사영평면을 이룹니다.
:::

:::example[위수가 3인 사영평면에서 직선 빼기]
점이 $\mathbb{Z}_{13}$의 원소이고 직선이 $\{i, i + 1, i + 3, i + 9\}$인 위수 $3$의 사영평면에서 직선 $\{0, 1, 3, 9\}$를 뺍시다. 남은 점은 아홉 개입니다. 뺀 직선의 점 $0$을 지나던 다른 세 직선 $\{12, 0, 2, 8\}$, $\{10, 11, 0, 6\}$, $\{4, 5, 7, 0\}$은 $\{2, 8, 12\}$, $\{6, 10, 11\}$, $\{4, 5, 7\}$이 되어 서로 만나지 않고 아홉 점을 덮습니다. 이것이 평행류 하나입니다.
:::

:::counterexample[직선은 지우고 점은 남기면]
(1)에서는 직선 $M$과 함께 그 위의 점도 모두 뺍니다. 직선만 빼고 점을 남기면 $M$의 두 점을 지나는 직선이 없어져 (다)가 깨집니다. 점 하나만 뺄 때도 아핀평면이 되지 않습니다. 그 점을 지나던 직선만 점이 하나 줄어, 직선마다 점의 개수가 같지 않게 됩니다.
:::

## 확인 질문

:::check[위수가 5인 유한 아핀평면에 (2)처럼 점과 직선을 더하면 점과 직선은 각각 몇 개가 됩니까?]
점은 $25 + 6 = 31$개이고 직선은 $30 + 1 = 31$개입니다. 위수 $5$인 유한 사영평면의 $5^2 + 5 + 1 = 31$과 맞습니다.
:::

:::check[평행류마다 점을 더할 때, 서로 다른 두 평행류에 같은 점을 더하면 무엇이 깨집니까?]
두 평행류의 직선은 $X$의 한 점에서 이미 만납니다. 같은 새 점을 더하면 두 직선이 두 점을 함께 지나게 되어, 두 점을 지나는 직선이 하나라는 조건이 깨집니다. (2)에서 $\theta$가 단사라는 것이 이것을 막습니다.
:::
