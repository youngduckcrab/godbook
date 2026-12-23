---
title: 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다
title_en: The Galois Group Permutes the Primes above a Rational Prime
aliases: [갈루아 수체의 efg = n, 갈루아 확대에서의 분해, efg = n, transitive action of the Galois group on primes]
kind: theorem
field: number-theory
msc: ["11R32", "11S15"]
level: undergrad
summary: "갈루아 수체에서 한 소수 위의 소 아이디얼은 갈루아 군의 원소로 서로 옮겨진다. 그래서 분기 지수와 잔류 차수가 모두 같고, 그 공통값 e, f 와 소 아이디얼의 개수 g 는 efg = n 을 만족한다."
requires: [galois-number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, factorization-into-prime-ideals, product-of-finitely-many-ideals, primes-above-a-rational-prime, dedekind-factorization-theorem, integral-basis-of-cubic-fields, factorization-of-primes-examples, group-action, orbit-of-an-action, chinese-remainder-theorem-for-rings, product-over-a-finite-set-in-a-commutative-ring, prime-number, quadratic-field, conjugation-on-quadratic-field, splitting-of-primes]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "13장 Ramification and Degree, Proposition 85 pp.77–78, Theorem 86 p.78, Lemma 87 p.78 과 그 증명 pp.78–79, 증명 뒤의 정의 p.79; 15장 Ramification in Quadratic Number Fields 의 첫머리 p.86"
    checked: original
    note: "(1)의 앞부분이 Proposition 85, (4)가 Theorem 86, (3)이 Lemma 87 이다. (3)의 증명의 길, 곧 옮길 수 없다고 가정하고 중국인의 나머지 정리로 원소를 잡아 노름을 보는 것은 출처의 것이다. 증명 뒤의 정의는 갈루아 체에서만 소수의 분기와 갈라짐을 정하는데(소 아이디얼의 분기는 p.71 에서 아무 수체에 대해 정한다), 출처의 split 은 g = n, 곧 이 사이트의 완전히 갈라진다와 같다. 15장의 첫머리는 Theorem 86 으로 (6)의 세 경우를 얻는다."
  - ref: stein-algebraic-number-theory
    loc: "9.2절 Decomposition of Primes: efg = n, Theorem 9.2.2 p.101 과 그 증명 pp.101–102; 9.2.1소절 Quadratic Extensions pp.102–103; 9.2.2소절 The Cube Root of Two p.103"
    checked: original
    note: "Theorem 9.2.2 는 수체의 상대 확대에서 (3)과 (4)를 진술한다. 9.2.1소절은 (6)의 세 경우를 e, f, g 로 나열하고, 9.2.2소절은 2의 세제곱근을 붙인 체에서 f 가 서로 다른 소수를 든다. 반례 '갈루아 수체가 아니면 잔류 차수가 다를 수 있다'가 같은 체이다."
  - ref: chen-napkin
    loc: "Ramification theory 장, The magic of Galois extensions 절, alg-NT/ramification.tex:121–280"
    checked: original
    note: "128–133행이 (2)의 앞부분이고, 173–182행의 정리가 (3)이고, 211–232행의 증명도 중국인의 나머지 정리와 노름을 쓴다. 234–254행이 (4)이다. 257–280행의 예는 5 를 2의 세제곱근을 붙인 체와 그것을 포함하는 갈루아 확대에서 분해한 것이고, 앞부분이 반례 '갈루아 수체가 아니면 잔류 차수가 다를 수 있다'의 분해이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/RamificationInertia/Galois.lean: exists_smul_eq_of_isGaloisGroup :129, ramificationIdx_eq_of_isGaloisGroup :142, inertiaDeg_eq_of_isGaloisGroup :149, ncard_primesOver_mul_ramificationIdxIn_mul_inertiaDegIn :264"
    checked: original
    note: "네 정리는 차례로 (3), (4)의 e 가 같다는 것, f 가 같다는 것, efg = n 을 더 일반적인 환에서 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
갈루아 수체와 그 갈루아 군은 [[galois-number-field|갈루아 수체]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 아이디얼의 노름은 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. 아래의 소수, 분기 지수 $e_P$, 잔류 차수 $f_P$, "분기한다", "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이고, 작용과 궤도는 [[group-action|군의 작용]]과 [[orbit-of-an-action|궤도]]의 것이다.

**설정.** $K$는 차수가 $n$인 갈루아 수체이고 $G$는 그 갈루아 군이며 $p$는 [[prime-number|소수]]이다. $P$ 아래의 소수가 $p$인 $\{0\}$이 아닌 $\mathcal{O}_K$의 소 아이디얼 $P$를 **$p$ 위의 소 아이디얼**(prime ideal above $p$)이라 한다. $\sigma \in G$와 $\mathcal{O}_K$의 아이디얼 $I$에 대하여 $\sigma(I) = \{\sigma(x) : x \in I\}$이다.

1. (정수환과 아이디얼을 지킨다) $\sigma \in G$이고 $I$, $J$가 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이면, $\sigma(\mathcal{O}_K) = \mathcal{O}_K$이고 $\sigma(I)$는 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이며 $[\mathcal{O}_K : \sigma(I)] = [\mathcal{O}_K : I]$이다. $\sigma(I)$가 소 아이디얼인 것은 정확히 $I$가 소 아이디얼일 때이다. 또 $\sigma(IJ) = \sigma(I)\sigma(J)$이고, $I \subseteq J$인 것은 정확히 $\sigma(I) \subseteq \sigma(J)$일 때이다. $m$이 $0$이 아닌 정수이면 $\sigma(\iota(m)\mathcal{O}_K) = \iota(m)\mathcal{O}_K$이다.
2. (작용) $P$가 $p$ 위의 소 아이디얼이고 $\sigma \in G$이면 $\sigma(P)$도 $p$ 위의 소 아이디얼이고 $e_{\sigma(P)} = e_P$, $f_{\sigma(P)} = f_P$이다. $(\sigma, P)$에 $\sigma(P)$를 대응시키는 함수는 $p$ 위의 소 아이디얼 전체의 집합 위의 $G$의 작용이다.
3. (궤도는 하나뿐이다) $P$와 $Q$가 $p$ 위의 소 아이디얼이면 $\sigma(P) = Q$인 $\sigma \in G$가 있다.
4. ($efg = n$) $p$ 위의 소 아이디얼의 분기 지수는 모두 같고 잔류 차수도 모두 같다. 그 공통값을 각각 $e$, $f$라 하고 $p$ 위의 소 아이디얼을 겹치지 않게 모두 늘어놓은 열을 $P_1, \dots, P_g$라 하면
   $$
   \begin{aligned}
   \iota(p)\mathcal{O}_K &= (P_1 \cdots P_g)^e, \\
   efg &= n
   \end{aligned}
   $$
   이다. 따라서 $e$, $f$, $g$는 모두 $n$의 약수이다.
5. (소 아이디얼 하나로 알아보기) $P$가 $p$ 위의 소 아이디얼이라 하자.
   - (i) $p$가 $K$에서 완전히 갈라지는 것은 정확히 $e_P = f_P = 1$일 때이다.
   - (ii) $p$가 $K$에서 분기하는 것은 정확히 $e_P \ge 2$일 때이다.
   - (iii) $\iota(p)\mathcal{O}_K$가 소 아이디얼인 것은 정확히 $f_P = n$일 때이다.
   - (iv) $n$이 소수이면 $e$, $f$, $g$ 가운데 하나만 $n$이고 나머지 둘은 $1$이다.
6. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, $p$가 $\mathcal{O}_d$에서 갈라질 때, 분기할 때, 관성일 때 $(e, f, g)$는 차례로 $(1, 1, 2)$, $(2, 1, 1)$, $(1, 2, 1)$이다. $P$가 $p$ 위의 소 아이디얼이면, $\sigma_d(P) \ne P$인 것은 정확히 $p$가 $\mathcal{O}_d$에서 갈라질 때이다. "갈라진다", "분기한다", "관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]], $\sigma_d$는 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 것이다.
:::

:::english
Galois number fields and their Galois groups, the ring of integers $\mathcal{O}_K$, norms of ideals, the prime below a prime ideal, the ramification index $e_P$, the residue degree $f_P$, ramification, complete splitting, actions, and orbits are as in the corresponding entries.

**Setting.** $K$ is a Galois number field of degree $n$, $G$ is its Galois group, and $p$ is a prime number. A nonzero prime ideal $P$ of $\mathcal{O}_K$ such that $p$ is the prime below $P$ is called a **prime ideal above $p$**. For $\sigma \in G$ and an ideal $I$ of $\mathcal{O}_K$, $\sigma(I) = \{\sigma(x) : x \in I\}$.

1. (The ring of integers and ideals are preserved) If $\sigma \in G$ and $I$, $J$ are nonzero ideals of $\mathcal{O}_K$, then $\sigma(\mathcal{O}_K) = \mathcal{O}_K$, $\sigma(I)$ is a nonzero ideal of $\mathcal{O}_K$, and $[\mathcal{O}_K : \sigma(I)] = [\mathcal{O}_K : I]$. The ideal $\sigma(I)$ is prime exactly when $I$ is prime. Also $\sigma(IJ) = \sigma(I)\sigma(J)$, and $I \subseteq J$ exactly when $\sigma(I) \subseteq \sigma(J)$. If $m$ is a nonzero integer, then $\sigma(\iota(m)\mathcal{O}_K) = \iota(m)\mathcal{O}_K$.
2. (Action) If $P$ is a prime ideal above $p$ and $\sigma \in G$, then $\sigma(P)$ is also a prime ideal above $p$, with $e_{\sigma(P)} = e_P$ and $f_{\sigma(P)} = f_P$. The function sending $(\sigma, P)$ to $\sigma(P)$ is an action of $G$ on the set of all prime ideals above $p$.
3. (There is only one orbit) If $P$ and $Q$ are prime ideals above $p$, then $\sigma(P) = Q$ for some $\sigma \in G$.
4. ($efg = n$) All prime ideals above $p$ have the same ramification index and the same residue degree. Let $e$ and $f$ be these common values, and let $P_1, \dots, P_g$ list all prime ideals above $p$ without repetition. Then $\iota(p)\mathcal{O}_K = (P_1 \cdots P_g)^e$ and $efg = n$. Hence $e$, $f$, $g$ are all divisors of $n$.
5. (Testing with one prime ideal) Let $P$ be a prime ideal above $p$.
   - (i) $p$ splits completely in $K$ exactly when $e_P = f_P = 1$.
   - (ii) $p$ ramifies in $K$ exactly when $e_P \ge 2$.
   - (iii) $\iota(p)\mathcal{O}_K$ is a prime ideal exactly when $f_P = n$.
   - (iv) If $n$ is a prime number, exactly one of $e$, $f$, $g$ is $n$ and the other two are $1$.
6. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$, then $(e, f, g)$ is $(1, 1, 2)$, $(2, 1, 1)$, or $(1, 2, 1)$ according as $p$ splits, ramifies, or is inert in $\mathcal{O}_d$. If $P$ is a prime ideal above $p$, then $\sigma_d(P) \ne P$ exactly when $p$ splits in $\mathcal{O}_d$. Splitting, ramification, inertness, and $\sigma_d$ are as in the entries on quadratic fields.
:::

## 직관

앞 단원의 등식 $\sum e_{P_i} f_{P_i} = n$만으로는 가능한 분해가 많습니다. 갈루아 수체에서는 그 많은 경우가 $efg = n$ 하나로 줄어듭니다. 까닭은 대칭입니다. 갈루아 군의 원소는 유리수를 움직이지 않으므로 $p$가 생성하는 아이디얼을 그대로 두고, 그 안의 소 아이디얼들만 서로 바꿉니다. 어느 소 아이디얼에서든 다른 것으로 갈 수 있으면, 한 소 아이디얼에서 잰 수는 나머지에서도 같습니다.

어디로든 갈 수 있다는 것은 노름이 알려 줍니다. $Q$에 속하는 원소 $x$의 노름은 $p$의 배수이고, 그래서 $p$ 위의 다른 소 아이디얼 $P$에도 속합니다. 그런데 노름은 $\sigma(x)$들의 곱입니다. 소 아이디얼 $P$가 곱을 품으면 인수 하나를 품으므로 어떤 $\sigma(x)$가 $P$에 들어 있습니다. $P$에서 갈 수 있는 소 아이디얼을 모두 피해서 $Q$에만 드는 $x$를 잡으면 이런 일이 일어날 수 없습니다.

갈루아 수체라는 가정은 $\sigma(x)$가 다시 $K$의 원소라는 데에 쓰입니다. 매장이 $K$ 밖으로 나가면 $\sigma(x)$를 $P$와 비교할 수 없습니다.

## 증명

:::idea
(3)은 귀류로 보입니다. $Q$가 $\sigma(P)$들 가운데 없다면 중국인의 나머지 정리로 $Q$에는 속하고 모든 $\sigma(P)$에서는 $1$과 합동인 $x$를 잡고, 그 노름을 $P$에서 봅니다. (4)는 (3)과 차수의 분해에서 곧바로 나옵니다.
:::

:::hint
(3)에서 $x$의 노름은 $x$의 배수이므로 $Q$에 속합니다. 정수가 $Q$에 속하면 $p$의 배수이고, 그러면 $P$에도 속합니다.
:::

:::proof
$\sigma \in G$를 공역을 $\mathbb{C}$로 두면 [[embeddings-of-a-number-field|수체의 매장]]의 (6)의 (iii)에 의해 $K$의 매장이고 $\sigma(K) = K$이다.

**(1)** 수체의 정수환의 (6)에 의해 $\sigma(\mathcal{O}_K) = \mathcal{O}_K$이다. 아이디얼에 관한 것은 $\sigma(K) = K$이므로 정수환의 아이디얼과 노름의 (7)이다. $m$이 $0$이 아닌 정수이면 $\sigma(\iota(m)) = \iota(m)$이므로 $\sigma(\iota(m)\mathcal{O}_K) = \iota(m)\sigma(\mathcal{O}_K) = \iota(m)\mathcal{O}_K$이다.

**(2)** $\sigma(P)$가 $p$ 위의 소 아이디얼이고 두 수가 같다는 것은 $\sigma(K) = K$이므로 수체의 정수환에서 소수의 분해의 (6)이다. $i_K(P) = P$이고 $(\sigma\tau)(P) = \sigma(\tau(P))$이므로 작용의 두 조건이 성립한다.

**(3)** 모든 $\sigma \in G$에서 $\sigma(P) \ne Q$라고 하자. 유한집합 $\{\sigma(P) : \sigma \in G\}$의 원소를 겹치지 않게 늘어놓은 열을 $P_1, \dots, P_m$이라 하면 $m \ge 1$이고, $Q, P_1, \dots, P_m$은 서로 다른 $\{0\}$이 아닌 소 아이디얼이다. [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (5)에 의해 이 열은 쌍마다 서로소이므로, [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해
$$
\begin{aligned}
x &\in Q, \\
x - 1 &\in P_j \quad (1 \le j \le m)
\end{aligned}
$$
인 $x \in \mathcal{O}_K$가 있다.

$N = \operatorname{Nm}_K(x)$([[norm-and-trace-in-a-number-field|수체의 노름과 대각합]])는 정수이고, 수체의 정수환의 (8)의 (ii)에 의해 $\iota(N)$은 $x$에 $\mathcal{O}_K$의 원소를 곱한 것이다. 따라서 $\iota(N) \in Q$이고, 수체의 정수환에서 소수의 분해의 (1)에 의해 $p \mid N$이다. $P$ 아래의 소수도 $p$이므로 같은 (1)에 의해 $\iota(N) \in P$이다.

갈루아 수체의 (3)의 (i)에 의해 $\iota(N) = \prod_{\sigma \in G} \sigma(x)$이고, (1)에 의해 인수는 모두 $\mathcal{O}_K$에 속한다. 이 등식을 환 준동형 $\mathcal{O}_K \to \mathcal{O}_K/P$로 옮기면 체 $\mathcal{O}_K/P$에서 $\prod_{\sigma \in G} (\sigma(x) + P) = 0$이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (8)에 의해 $\sigma(x) \in P$인 $\sigma \in G$가 있다. 그러면 $x \in \sigma^{-1}(P)$이고, $\sigma^{-1}(P) = P_j$인 $j$가 있다. $x \in P_j$이고 $x - 1 \in P_j$이므로 $1 \in P_j$인데, 소 아이디얼 $P_j$는 $\mathcal{O}_K$와 다르므로 모순이다.

**(4)** 공통값이 있다는 것은 (2)와 (3)이다. 수체의 정수환에서 소수의 분해의 (3)에 의해 $\iota(p)\mathcal{O}_K = P_1^e \cdots P_g^e$이고, [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (8)의 (iii)을 되풀이하면 이것은 $(P_1 \cdots P_g)^e$이다. 같은 항목(소수의 분해)의 (4)에 의해 $n = \sum_{i=1}^{g} ef = efg$이다.

**(5)** (4)에 의해 $e_P = e$, $f_P = f$이다. (i)과 (ii)는 수체의 정수환에서 소수의 분해의 (5)의 (ii)와 분기의 정의를 공통값으로 쓴 것이다. (iii) $\iota(p)\mathcal{O}_K$가 소 아이디얼인 것은 같은 (5)의 (iii)에 의해 $g = 1$이고 $e = 1$인 것이고, $efg = n$이므로 이것은 $f = n$과 같다. (iv) 소수 $n$이 세 자연수의 곱 $efg$와 같으면 하나는 $n$이고 나머지는 $1$이다.

**(6)** $(e, f, g)$는 수체의 정수환에서 소수의 분해의 (7)이다. $G = \{i_K, \sigma_d\}$이므로, $g = 2$이면 (3)에 의해 $P$를 다른 소 아이디얼로 보내는 $\sigma \in G$가 있고 그것은 $\sigma_d$이다. $g = 1$이면 $\sigma_d(P)$도 $p$ 위의 소 아이디얼이므로 $\sigma_d(P) = P$이다. $g = 2$인 것은 $p$가 갈라지는 것과 같다.
:::

## 예시와 반례

:::example[차수가 $3$인 갈루아 수체의 세 가지 분해]
$X^3 + X^2 - 2X - 1$의 근 $\gamma$를 붙인 체 $K$는 차수가 $3$인 갈루아 수체입니다. (5)의 (iv)에 의해 가능한 분해는 세 가지뿐이고, 세 가지가 모두 나타납니다. [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (4)에 의해 $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$이므로 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기]]를 모든 소수에 쓸 수 있습니다.

- $p = 2$: 법 $2$로 $X^3 + X^2 + 1$은 근이 없어 기약이고, $f = 3$입니다.
- $p = 7$: 법 $7$로 $(X - 2)^3$이고, $e = 3$입니다.
- $p = 13$: 법 $13$으로 $(X + 3)(X + 5)(X + 6)$이고, $g = 3$입니다.
:::

:::example[$\iota(\mathbb{Q})$에서는 모든 소수가 완전히 갈라진다]
$K = \iota(\mathbb{Q})$이면 $n = 1$이므로 모든 소수 $p$에서 $e = f = g = 1$입니다. $\iota(p)\mathcal{O}_K$는 소 아이디얼이면서 "완전히 갈라진다"의 조건 $g = n$도 만족합니다.
:::

:::counterexample[갈루아 수체가 아니면 잔류 차수가 다를 수 있다]
$K = \iota(\mathbb{Q})(\gamma)$이고 $\gamma^3 = 2$이면 $K$는 갈루아 수체가 아닙니다. [[factorization-of-primes-examples|삼차체에서 소수를 분해한 예]]의 (2)의 (iii)에 의해 $5$ 위의 소 아이디얼은 둘이고 잔류 차수는 $1$과 $2$입니다. $\operatorname{Aut}(K) = \{i_K\}$이므로 자기동형으로는 한쪽을 다른 쪽으로 옮길 수 없습니다. 차수의 분해 $1 \cdot 1 + 1 \cdot 2 = 3$은 성립하지만 $efg = 3$ 꼴로 쓸 공통값이 없습니다.
:::

## 확인 질문

:::check[차수가 $4$인 갈루아 수체에서 $p$ 위의 소 아이디얼이 정확히 셋일 수 있는가?]
없습니다. (4)에 의해 $g$는 $4$의 약수이므로 $1$, $2$, $4$ 가운데 하나입니다. 갈루아 수체라는 가정이 없으면 (4)를 쓸 수 없고, 앞 단원의 차수의 분해 $1 + 1 + 2 = 4$는 $g = 3$을 막지 않습니다.
:::

:::check[$\sigma(P) = P$이면 $\sigma$는 $P$의 원소를 하나하나 고정하는가?]
그렇지 않습니다. $\sigma(P) = P$는 집합으로 같다는 말입니다. $K = \iota(\mathbb{Q})(i)$이고 $P = \iota(3)\mathcal{O}_K$이면 $\sigma(P) = P$이지만, $3i \in P$는 켤레를 취하는 $\sigma$에 의해 $-3i$로 갑니다.
:::
