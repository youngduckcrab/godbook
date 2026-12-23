---
title: 폭스 n-색칠
title_en: Fox n-Colorings
aliases: [n-색칠, 3-색칠, 폭스 색칠, 변의 색, 자명한 색칠, Fox coloring, tricoloring, Fox tricoloring, n-coloring of a link diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 다이어그램의 변마다 법 n의 정수를 하나씩 붙인다. 위로 지날 때는 색이 그대로이고, 아래로 지날 때는 앞뒤 두 색의 합이 위로 지나는 가닥의 색의 두 배가 되어야 한다. 이런 색칠은 더할 수 있고, 모든 변에 같은 색을 붙인 자명한 색칠은 언제나 있다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, integers-modulo-n, group, subgroup, lagrange-theorem, number-of-functions, orbits-of-a-permutation, transposition-changes-orbit-count, link-diagram, link-diagram-examples, mirror-reverse-crossing-change]
proof: full
sources:
  - ref: przytycki-trieste-look
    loc: "Definition 1.4, p. 9; Proposition 1.7과 그 증명, p. 10; 각주 8, p. 16; 1.6절, p. 18; Definition 2.1과 Fig. 2.1, p. 21; Lemma 2.3 (a), p. 22"
    checked: original
    note: "출처의 Definition 2.1 은 교차점마다 아래로 지나는 두 호의 색의 합이 위로 지나는 호의 색의 두 배와 법 k 로 같아야 한다고 정하고, 색칠 전체가 아벨군을 이룬다고 적는다. 출처가 색을 붙이는 곳은 아래로 지나는 곳에서만 끊은 호이고, 이 항목이 색을 붙이는 곳은 위로 지나는 곳에서도 끊은 변이다. (위 가닥)의 조건이 그 차이를 메운다. Definition 1.4 는 세 색이 모두 나오거나 한 색만 나와야 한다는 말로 3-색칠을 정하고, 한 색만 쓴 것을 'trivial Fox tricoloring' 이라 부른다. (5)는 그 말과 Definition 2.1 의 k = 3 인 경우가 같다는 것이다. (1)과 (2)의 약수 부분은 Proposition 1.7 의 증명과 Lemma 2.3 (a)에 있는 내용과 겹친다. 각주 8 은 폭스 색칠의 이론이 가상 연환에서도 통한다고 적는다('The theory of Fox colorings works for virtual links or tangles.'). 18쪽의 tri(T_n) = 3^n 은 (3)의 n = 3 인 경우이다."
  - ref: przytycki-3-coloring
    loc: "Definition 1.1, p. 3; Lemma 1.4와 그 증명, p. 4; 1절, p. 8; Definition 2.1과 Lemma 2.2 (c), p. 11"
    checked: original
    note: "Lemma 1.4 의 증명은 3-색칠을 교차점마다 세 색의 합이 법 3 으로 0 이라는 조건으로 적고 색칠이 부분군을 이룬다고 한다. (5)의 증명에 나오는 등식과 같다. Lemma 2.2 (c)는 n-색칠이 아벨군을 이룬다는 것이다. 8쪽에도 성분이 n 개인 자명한 연환에서 tri(T_n) = 3^n 이라는 말이 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과 $c_o$, $c_u$, 변의 집합 $E_D$, 성분의 수는 그 항목의 것이다. 통과 $q$로 들어오는 변은 $\nu^{-1}(q)$이고 $q$에서 나가는 변은 $q$이다. $n$이 자연수일 때 $\mathbb{Z}_n$과 그 덧셈, 원소 $[a]$는 [[integers-modulo-n|법 n의 정수]]의 것이고, $P \in \mathbb{Z}_n$이면 $2P = P + P$로 쓴다.

**색칠.** 함수 $\lambda : E_D \to \mathbb{Z}_n$이 모든 교차점 $c \in C$에서 다음 두 조건을 만족하면 $\lambda$를 $D$의 **$n$-색칠**(Fox $n$-coloring)이라 하고, $\lambda(e)$를 변 $e$의 **색**이라 한다.

- (위 가닥) $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$
- (아래 가닥) $\lambda(\nu^{-1}(c_u)) + \lambda(c_u) = 2\lambda(c_o)$

곧 교차점을 위로 지날 때는 색이 바뀌지 않는다. 아래로 지날 때는 들어오는 변의 색과 나가는 변의 색의 합이 위로 지나는 가닥의 색의 두 배이다. $C = \emptyset$이면 조건이 없다. $D$의 $n$-색칠 전체의 집합을 $\operatorname{Fox}_n(D)$로 쓴다. 모든 변의 색이 같은 함수를 **자명한 색칠**이라 하고, $n$-색칠이지만 자명한 색칠이 아닌 것을 **자명하지 않은** $n$-색칠이라 한다.

다음이 성립한다.

1. (더하기) $E_D$에서 $\mathbb{Z}_n$으로의 함수 전체는 값끼리 더하는 연산으로 아벨군이고, $\operatorname{Fox}_n(D)$는 그 [[subgroup|부분군]]이다. 자명한 색칠은 모두 $n$-색칠이고, 그 전체는 원소가 $n$개인 $\operatorname{Fox}_n(D)$의 부분군이다.
2. (개수) $\operatorname{Fox}_n(D)$는 유한집합이다. $|\operatorname{Fox}_n(D)|$는 $n$의 배수이고 $n^{|E_D|}$의 약수이다. 자명하지 않은 $n$-색칠이 있는 것은 정확히 $|\operatorname{Fox}_n(D)| > n$일 때이다.
3. (교차점이 없을 때) $C = \emptyset$이면 $|\operatorname{Fox}_n(D)| = n^k$이다.
4. (작은 $n$) $|\operatorname{Fox}_1(D)| = 1$이다. $\lambda : E_D \to \mathbb{Z}_2$가 $2$-색칠인 것은 정확히 모든 통과 $p$에서 $\lambda(\nu^{-1}(p)) = \lambda(p)$일 때, 곧 $\lambda$가 성분마다 한 색일 때이다. 따라서 $D$의 성분의 수를 $\ell$이라 하면 $|\operatorname{Fox}_2(D)| = 2^{\ell}$이다.
5. ($n = 3$) $n = 3$일 때 교차점 $c$에서 (아래 가닥)의 조건은, 세 색 $\lambda(\nu^{-1}(c_u))$, $\lambda(c_u)$, $\lambda(c_o)$가 모두 같거나 셋이 서로 다르다는 것과 같은 조건이다.
6. (거울상과 뒤집기) [[mirror-reverse-crossing-change|거울상]] $D^-$에서는 $\operatorname{Fox}_n(D^-) = \operatorname{Fox}_n(D)$이다. 뒤집은 다이어그램 $D^{\mathsf r}$에서는 $|\operatorname{Fox}_n(D^{\mathsf r})| = |\operatorname{Fox}_n(D)|$이다. 더 자세히, $\lambda \in \operatorname{Fox}_n(D)$에, 통과 $p$에서 값이 $\lambda(\nu^{-1}(p))$이고 $1 \le i \le k$에서 $(i, w)$의 값이 $\lambda(i, w)$인 함수를 대응시키면 $\operatorname{Fox}_n(D)$에서 $\operatorname{Fox}_n(D^{\mathsf r})$로의 전단사이다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. The passes $c_o$, $c_u$, the set of edges $E_D$ and the number of components are as in that entry. The edge entering the pass $q$ is $\nu^{-1}(q)$ and the edge leaving $q$ is $q$. For a natural number $n$, $\mathbb{Z}_n$, its addition and its elements $[a]$ are as in the entry on the integers modulo $n$, and we write $2P = P + P$ for $P \in \mathbb{Z}_n$.

**Colorings.** If a function $\lambda : E_D \to \mathbb{Z}_n$ satisfies the following two conditions at every crossing $c \in C$, then $\lambda$ is called an **$n$-coloring** (Fox $n$-coloring) of $D$, and $\lambda(e)$ is called the **color** of the edge $e$.

- (Over strand) $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$
- (Under strand) $\lambda(\nu^{-1}(c_u)) + \lambda(c_u) = 2\lambda(c_o)$

That is, the color does not change when we pass over a crossing. When we pass under, the sum of the colors of the entering and leaving edges is twice the color of the over strand. If $C = \emptyset$ there is no condition. The set of all $n$-colorings of $D$ is written $\operatorname{Fox}_n(D)$. A function giving the same color to all edges is called a **trivial coloring**, and an $n$-coloring that is not a trivial coloring is called a **nontrivial** $n$-coloring.

The following hold.

1. (Addition) The functions from $E_D$ to $\mathbb{Z}_n$ form an abelian group under addition of values, and $\operatorname{Fox}_n(D)$ is a subgroup of it. Every trivial coloring is an $n$-coloring, and the trivial colorings form a subgroup of $\operatorname{Fox}_n(D)$ with $n$ elements.
2. (Number) $\operatorname{Fox}_n(D)$ is a finite set. $|\operatorname{Fox}_n(D)|$ is a multiple of $n$ and a divisor of $n^{|E_D|}$. A nontrivial $n$-coloring exists exactly when $|\operatorname{Fox}_n(D)| > n$.
3. (No crossings) If $C = \emptyset$, then $|\operatorname{Fox}_n(D)| = n^k$.
4. (Small $n$) $|\operatorname{Fox}_1(D)| = 1$. A function $\lambda : E_D \to \mathbb{Z}_2$ is a $2$-coloring exactly when $\lambda(\nu^{-1}(p)) = \lambda(p)$ for every pass $p$, that is, when $\lambda$ has one color on each component. Hence $|\operatorname{Fox}_2(D)| = 2^{\ell}$, where $\ell$ is the number of components of $D$.
5. ($n = 3$) When $n = 3$, the (under strand) condition at a crossing $c$ is the same as the condition that the three colors $\lambda(\nu^{-1}(c_u))$, $\lambda(c_u)$, $\lambda(c_o)$ are all equal or pairwise different.
6. (Mirror image and reverse) For the mirror image $D^-$ we have $\operatorname{Fox}_n(D^-) = \operatorname{Fox}_n(D)$. For the reverse $D^{\mathsf r}$ we have $|\operatorname{Fox}_n(D^{\mathsf r})| = |\operatorname{Fox}_n(D)|$. More precisely, assigning to $\lambda \in \operatorname{Fox}_n(D)$ the function whose value at a pass $p$ is $\lambda(\nu^{-1}(p))$ and whose value at $(i, w)$ is $\lambda(i, w)$ for $1 \le i \le k$ is a bijection from $\operatorname{Fox}_n(D)$ to $\operatorname{Fox}_n(D^{\mathsf r})$.
:::

## 직관

세잎매듭을 색연필 세 자루로 칠한다고 합시다. 끈을 따라 걸으면서 칠하는데, 다른 가닥의 밑으로 들어갈 때만 색을 바꿀 수 있습니다. 규칙은 하나입니다. 엇갈리는 곳에 모이는 세 가닥, 곧 위로 지나는 가닥과 밑으로 들어가는 가닥과 밑에서 나오는 가닥의 색이 모두 같거나 모두 달라야 합니다. 한 색으로만 칠하는 것은 언제나 됩니다. 두 색 이상을 써서 칠할 수 있는지는 매듭마다 다릅니다. 이것이 $n = 3$인 경우이고, (5)가 그 말을 등식으로 바꿉니다.

색을 수로 바꾸면 색이 셋보다 많을 때도 규칙을 적을 수 있습니다. 위 가닥의 색 $b$를 거울이라고 생각해 봅시다. 수직선에서 $a$를 $b$에 비추면 $2b - a$가 됩니다. (아래 가닥)의 조건은 밑으로 지날 때 색이 위 가닥의 색에 비추어진다는 말입니다. 두 번 비추면 제자리로 돌아오므로 어느 쪽에서 들어오는지는 상관이 없고, 그래서 정의에 교차점의 부호가 나오지 않습니다. $D$와 거울상 $D^-$의 색칠이 같은 것은 이 때문입니다. 폭스 색칠은 $D$와 $D^-$를 가르지 못합니다.

이 항목의 "색칠"은 그래프의 [[graph-coloring|꼭짓점 색칠]]과 다른 것입니다. 꼭짓점 색칠은 이웃한 꼭짓점의 색이 다를 것만 요구하고, 여기서는 모이는 세 색 사이의 등식을 요구합니다.

## 증명

:::idea
조건이 모두 $\lambda$에 관한 일차식이므로 색칠끼리 더해도 색칠이다. 개수에 관한 말은 라그랑주 정리에서 나온다. $n = 2$이면 두 배가 $0$이고, $n = 3$이면 두 배가 역원이다.
:::

:::hint
$\mathbb{Z}_2$에서는 $P + Q = [0]$인 것과 $P = Q$인 것이 같은 조건입니다. $\mathbb{Z}_3$에서는 $2P = -P$입니다.
:::

:::proof
**(1)** $E_D$에서 $\mathbb{Z}_n$으로의 함수 $\lambda$, $\mu$에 대하여 $(\lambda + \mu)(e) = \lambda(e) + \mu(e)$로 두면, [[integers-modulo-n|법 n의 정수]]의 3과 4의 계산 법칙이 변마다 성립하므로 [[group|아벨군]]이 된다. 항등원은 값이 모두 $[0]$인 함수이고 $\lambda$의 역원은 값이 $-\lambda(e)$인 함수이다. $\lambda$, $\mu$가 $n$-색칠이면 (위 가닥)의 두 등식을 더하고 (아래 가닥)의 두 등식을 더해 $\lambda + \mu$의 두 조건을 얻는다. 양변의 역원을 잡으면 $-\lambda$의 두 조건을 얻는다. 값이 모두 $[0]$인 함수도 두 조건을 만족한다. 따라서 $\operatorname{Fox}_n(D)$는 부분군이다.

값이 모두 $P$인 함수는 $P = P$, $P + P = 2P$이므로 $n$-색칠이다. 이런 함수의 합과 역원도 같은 꼴이므로 그 전체는 부분군이다. [[link-diagram|연환 다이어그램]]의 1에 의해 $|E_D| = 2|C| + k$이고, $C = \emptyset$이면 $k \ge 1$이므로 $E_D$는 공집합이 아니다. 따라서 $P$가 다르면 함수도 다르고, 자명한 색칠은 $|\mathbb{Z}_n| = n$개이다.

**(2)** [[number-of-functions|함수의 개수]]의 3에 의해 $E_D$에서 $\mathbb{Z}_n$으로의 함수는 $n^{|E_D|}$개이다. 그 부분군인 $\operatorname{Fox}_n(D)$는 유한집합이고, [[lagrange-theorem|라그랑주 정리]]의 1에 의해 그 원소의 개수는 $n^{|E_D|}$의 약수이다. (1)의 자명한 색칠의 부분군에 같은 정리를 쓰면 $n$은 $|\operatorname{Fox}_n(D)|$의 약수이다. 자명한 색칠이 꼭 $n$개이므로, 그 밖의 색칠이 있는 것은 정확히 $|\operatorname{Fox}_n(D)| > n$일 때이다.

**(3)** 조건이 없으므로 $\operatorname{Fox}_n(D)$는 원소가 $k$개인 $E_D$에서 $\mathbb{Z}_n$으로의 함수 전체이고, 함수의 개수의 3에 의해 $n^k$개이다.

**(4)** $\mathbb{Z}_1$은 원소가 하나이므로 함수가 하나뿐이고 그것은 자명한 색칠이다.

$n = 2$라 하자. 모든 $P \in \mathbb{Z}_2$에서 $2P = [0]$이고, $P + Q = [0]$인 것은 $Q = -P = P$인 것과 같다. 따라서 (아래 가닥)의 조건은 $\lambda(\nu^{-1}(c_u)) = \lambda(c_u)$이다. (위 가닥)과 합치면 모든 통과 $p$에서 $\lambda(\nu^{-1}(p)) = \lambda(p)$라는 조건이고, 이것은 $\lambda$가 $\nu$의 [[orbits-of-a-permutation|궤도]]마다 한 값을 갖는다는 말이다. 교차점 없는 원에는 조건이 없다. 그러므로 $2$-색칠은 성분마다 $\mathbb{Z}_2$의 원소를 하나씩 정하는 함수와 하나씩 대응하고, 함수의 개수의 3에 의해 $2^{\ell}$개이다.

**(5)** 세 색을 차례로 $x$, $y$, $z$라 하자. $\mathbb{Z}_3$에서 $3z = [0]$이므로 $2z = -z$이고, (아래 가닥)의 조건은 $x + y + z = [0]$이다. 셋이 모두 같으면 합은 $3x = [0]$이고, 셋이 서로 다르면 합은 $[0] + [1] + [2] = [3] = [0]$이다. 거꾸로 $x + y + z = [0]$이고 셋 가운데 둘이 같다고 하자. 그 둘을 $s$, 나머지를 $t$라 하면 $t = -2s = s$이므로 셋이 모두 같다. 따라서 합이 $[0]$이면 셋이 모두 같거나 서로 다르다.

**(6)** $D^- = (C, -\varepsilon, \nu, k)$이고 두 조건에는 $\varepsilon$이 나오지 않으므로 $\operatorname{Fox}_n(D^-) = \operatorname{Fox}_n(D)$이다.

$D^{\mathsf r} = (C, \varepsilon, \nu^{-1}, k)$에서 통과 $q$로 들어오는 변은 $(\nu^{-1})^{-1}(q) = \nu(q)$이고 나가는 변은 $q$이다. $\lambda \in \operatorname{Fox}_n(D)$에 대응하는 함수를 $\lambda'$이라 하면 $\lambda'(\nu(q)) = \lambda(q)$이고 $\lambda'(q) = \lambda(\nu^{-1}(q))$이다. 곧 통과마다 들어오는 색과 나가는 색이 서로 바뀐다. $q = c_o$에서는 두 색이 같으므로 $\lambda'$의 (위 가닥)이 성립하고 $\lambda'(c_o) = \lambda(c_o)$이다. $q = c_u$에서는
$$
\begin{aligned}
&\lambda'(\nu(c_u)) + \lambda'(c_u) \\
&\quad = \lambda(c_u) + \lambda(\nu^{-1}(c_u)) \\
&\quad = 2\lambda(c_o) = 2\lambda'(c_o)
\end{aligned}
$$
이므로 (아래 가닥)이 성립한다. 따라서 $\lambda' \in \operatorname{Fox}_n(D^{\mathsf r})$이다. $(D^{\mathsf r})^{\mathsf r} = D$이므로 같은 방법으로 $\mu \in \operatorname{Fox}_n(D^{\mathsf r})$에 통과 $p$에서 값이 $\mu(\nu(p))$이고 교차점 없는 원에서 $\mu$와 같은 함수를 대응시키면 $\operatorname{Fox}_n(D)$의 원소이고, 두 대응은 서로 역이다. 따라서 전단사이고 개수가 같다.
:::

## 예시와 반례

:::example[세잎매듭의 3-색칠 하나]
[[link-diagram-examples|오른손 세잎매듭]]의 코드는 O1+ U2+ O3+ U1+ O2+ U3+입니다. $1_o$에서 나가는 변부터 차례로 색을 붙여 봅시다.

| 변 (나온 통과) | $1_o$ | $2_u$ | $3_o$ | $1_u$ | $2_o$ | $3_u$ |
|---|---|---|---|---|---|---|
| 색 | $[0]$ | $[1]$ | $[1]$ | $[2]$ | $[2]$ | $[0]$ |

위 통과 앞뒤에서는 색이 같습니다. $3_o$로 들어오는 변은 $2_u$이고 둘 다 $[1]$입니다. $1_o$로 들어오는 변은 $3_u$이고 둘 다 $[0]$입니다. 아래 통과에서는 (5)를 씁니다. $2_u$에서는 $[0]$이 들어와 $[1]$로 나가고 위 가닥 $2_o$의 색은 $[2]$이므로 세 색이 모두 다릅니다. $1_u$에서는 $[1]$이 $[2]$로 나가고 위 가닥은 $[0]$, $3_u$에서는 $[2]$가 $[0]$으로 나가고 위 가닥은 $[1]$입니다. 따라서 자명하지 않은 $3$-색칠입니다.
:::

:::example[법 4에서는 두 가지 색으로도 된다]
가상 호프 연환 (O1+)(U1+)의 변은 $1_o$와 $1_u$ 둘입니다. 각 변은 자기가 나온 통과로 되돌아옵니다. 변 $1_o$의 색을 $x$, 변 $1_u$의 색을 $y$라 하면 (위 가닥)은 $x = x$이고 (아래 가닥)은 $2y = 2x$입니다. $\mathbb{Z}_4$에서 $x = [0]$, $y = [2]$이면 $2y = [4] = [0] = 2x$입니다. 두 색만 쓰는 자명하지 않은 $4$-색칠입니다. $\mathbb{Z}_3$에서는 $2y = 2x$이면 $x = y$이므로 자명한 색칠뿐입니다.
:::

:::counterexample[법 5에서는 "모두 같거나 모두 다르다"로 바꿀 수 없다]
(5)는 $n = 3$에서만 쓸 수 있습니다. $n = 5$에서 아래로 지나는 두 변의 색이 $[0]$, $[1]$이고 위 가닥의 색이 $[2]$이면 세 색은 서로 다릅니다. 그런데 $[0] + [1] = [1]$이고 $2 \cdot [2] = [4]$이므로 (아래 가닥)의 조건은 깨집니다.
:::

:::counterexample[위로 지날 때 색을 바꾸면]
위 표에서 변 $3_o$의 색만 $[1]$에서 $[2]$로 바꾸어 봅시다. $3_o$로 들어오는 변 $2_u$의 색은 $[1]$이므로 (위 가닥)의 조건이 깨집니다. 위로 지나는 끈은 끊기지 않은 한 가닥이라는 것을 이 조건이 말해 줍니다.
:::

## 확인 질문

:::check[색을 한꺼번에 옮기기]
$\lambda$가 $D$의 $5$-색칠입니다. 모든 변의 색에 $[3]$을 더한 함수와 모든 변의 색을 두 배로 한 함수도 $5$-색칠인가요?

**답.** 둘 다 $5$-색칠입니다. 앞의 것은 $\lambda$와 자명한 색칠의 합이고 뒤의 것은 $\lambda + \lambda$이므로 (1)에 의해 부분군 $\operatorname{Fox}_5(D)$의 원소입니다.
:::

:::check[2-색칠로 알 수 있는 것]
어떤 다이어그램의 $2$-색칠이 $8$개입니다. 이 다이어그램은 매듭 다이어그램일 수 있나요?

**답.** 없습니다. (4)에 의해 $2^{\ell} = 8$이므로 성분의 수 $\ell$은 $3$입니다. $2$-색칠의 개수는 성분의 수가 이미 알려 주는 것을 다시 말할 뿐입니다.
:::

:::check[호프 연환의 색칠]
호프 연환 (O1+ U2+)(O2+ U1+)에서 변 $1_o$, $2_u$, $2_o$, $1_u$의 색을 차례로 $[0]$, $[0]$, $[3]$, $[3]$으로 하면 $6$-색칠인가요?

**답.** 그렇습니다. $1_o$로 들어오는 변은 $2_u$이고 둘 다 $[0]$, $2_o$로 들어오는 변은 $1_u$이고 둘 다 $[3]$이므로 (위 가닥)이 성립합니다. $2_u$에서는 $[0] + [0] = [0]$이고 $2 \cdot [3] = [6] = [0]$입니다. $1_u$에서는 $[3] + [3] = [0]$이고 $2 \cdot [0] = [0]$입니다.
:::
