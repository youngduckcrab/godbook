---
title: 모든 부분집합을 재는 측도
title_en: "Measures Defined on All Subsets"
aliases: [가산 서수 전체 위의 측도, 울람의 정리, "Ulam's theorem on measures"]
kind: theorem
field: measure-theory
msc: ["28E15", "03E05"]
level: undergrad
proof: full
summary: "가산 서수 전체 H(ℕ) 의 앞부분을 ℕ 에 넣는 단사의 족이 있으면, H(ℕ) 의 모든 부분집합에서 정해지고 한 점의 측도가 모두 0 인 유한 측도는 영측도뿐임을 울람 행렬로 증명한다. H(ℕ) 과 ℝ 의 크기가 같으면 ℝ 에서도 그렇고, 닫힌구간의 길이를 ℝ 의 모든 부분집합의 측도로 넓힐 수 없다."
requires: [hartogs-theorem, measure, measure-examples, sigma-algebra, regularity-of-the-next-cardinal, regular-and-singular-cardinals, ulam-matrix, well-ordered-set, comparing-cardinalities, continuum-hypothesis, countably-infinite-set, injections-and-surjections-compared, series-in-extended-nonnegative-reals, next-cardinal-after-a-well-orderable-set, finite-ordinals-and-omega, archimedean-property, image-and-preimage]
sources:
  - ref: bartoszynski-halbeisen-banach-kuratowski
    loc: "0절 Introduction, p.1–2"
    checked: original
    note: "출처는 ω₁ 의 모든 부분집합에서 정해지고 한 점에서 0 인 σ-가법 유한 측도가 영측도뿐이라는 울람의 정리와, CH 이면 [0, 1] 에도 영이 아닌 그런 측도가 없다는 따름을 증명 없이 적는다. (1)과 (4)의 앞부분에 대응한다. 출처의 ω₁ 은 이 사이트의 H(ℕ) 에, CH 는 (CHω) 에 해당한다. 증명은 이 항목에서 적은 것이고, 단사의 족을 가정에 드러냈다."
  - ref: inamdar-rinot-was-ulam-right
    loc: "5절 첫머리, p.23"
    checked: original
    note: "출처는 울람 행렬을 행마다 서로소이고 열마다 합집합이 거의 전체인 집합의 표로 정하고, 이것이 여러 아이디얼에 관한 정리를 증명하는 도구라고 적는다. (1)의 증명은 측도가 0 인 집합 전체에 이 도구를 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H(\mathbb{N})$은 [[hartogs-theorem|하르톡스 정리]], 측도와 유한 측도는 [[measure|측도와 측도공간]], 영측도는 [[measure-examples|측도의 예]]의 (1), 앞부분의 단사의 족은 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], $|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]], 문장 (CHω), 곧 "$|H(\mathbb{N})| = |\mathbb{R}|$이다"는 [[continuum-hypothesis|연속체 가설]]의 것이다.

**전체 측도.** $X$가 집합일 때 $\mathscr{P}(X)$는 $X$ 위의 σ-대수이다([[sigma-algebra|σ-대수와 가측공간]]의 (5)). $(X, \mathscr{P}(X))$ 위의 측도를 $X$ 위의 **전체 측도**라 부른다. 곧 $X$의 모든 부분집합에서 값이 정해진 측도이다. 전체 측도 $\mu$가 모든 $x \in X$에서 $\mu(\{x\}) = 0$일 때 $\mu$가 **점에서 $0$이다**라고 한다. 다음이 성립한다.

1. (가산 서수 전체) $H(\mathbb{N})$의 앞부분의 단사의 족이 있으면, $H(\mathbb{N})$ 위의 전체 측도로서 유한 측도이고 점에서 $0$인 것은 영측도뿐이다.
2. ($\mathbb{R}$의 정렬이 있으면) $\mathbb{R}$을 정렬할 수 있으면 (1)의 결론이 성립한다.
3. (다른 집합으로) $H(\mathbb{N})$의 앞부분의 단사의 족이 있고 $X$가 $|X| \le |H(\mathbb{N})|$인 집합이면, $X$ 위의 전체 측도로서 유한 측도이고 점에서 $0$인 것은 영측도뿐이다.
4. (실수에서) (CHω)가 성립한다고 하자. $\mathbb{R}$ 위의 전체 측도로서 유한 측도이고 점에서 $0$인 것은 영측도뿐이다. 또 $a < b$인 모든 실수 $a$, $b$에서 $\nu([a, b]) = b - a$인 $\mathbb{R}$ 위의 전체 측도 $\nu$는 없다.
:::

:::english
$H(\mathbb{N})$, measures and finite measures, the zero measure, families of injections of the initial parts, well-orderability, $|A| \le |B|$ and the sentence (CHω), that is, "$|H(\mathbb{N})| = |\mathbb{R}|$", are as in the earlier entries.

**Total measures.** If $X$ is a set, $\mathscr{P}(X)$ is a σ-algebra on $X$. A measure on $(X, \mathscr{P}(X))$ is called a **total measure** on $X$; that is, it is a measure whose value is defined on all subsets of $X$. We say that a total measure $\mu$ **vanishes at points** if $\mu(\{x\}) = 0$ for every $x \in X$. The following hold.

1. (The set of all countable ordinals) If $H(\mathbb{N})$ has a family of injections of its initial parts, then the zero measure is the only finite total measure on $H(\mathbb{N})$ that vanishes at points.
2. (If the reals are well-orderable) If $\mathbb{R}$ is well-orderable, then the conclusion of (1) holds.
3. (Other sets) If $H(\mathbb{N})$ has a family of injections of its initial parts and $X$ is a set with $|X| \le |H(\mathbb{N})|$, then the zero measure is the only finite total measure on $X$ that vanishes at points.
4. (On the reals) Suppose that (CHω) holds. The zero measure is the only finite total measure on $\mathbb{R}$ that vanishes at points. Moreover there is no total measure $\nu$ on $\mathbb{R}$ with $\nu([a, b]) = b - a$ for all real numbers $a < b$.
:::

## 직관

길이가 $1$인 끈을 $H(\mathbb{N})$의 원소들에게 나누어 주되 원소 하나하나는 $0$을 받게 하고 싶습니다. 어떤 부분집합을 말해도 그 부분집합이 받은 양이 정해져 있어야 합니다. 원소 하나가 $0$이면 가산 개를 모아도 $0$입니다. 그러므로 모든 양은 비가산인 집합에 흩어져 있어야 합니다.

울람 행렬은 이것을 막습니다. 표의 한 열을 모두 합치면 가산 개를 뺀 전체이고 한 열의 칸은 가산 개이므로, 열마다 $0$이 아닌 양을 받은 칸이 있습니다. 열은 비가산 개이고 행은 가산 개이므로 그런 칸이 비가산 개 들어 있는 행이 있습니다. 한 행의 칸들은 겹치지 않습니다. 그런데 겹치지 않는 비가산 개의 집합이 모두 $0$보다 큰 양을 받으면 합이 유한할 수 없습니다. 받은 양이 $1/j$보다 큰 집합은 유한 개뿐이고, $j$를 모두 훑어도 가산 개뿐이기 때문입니다.

## 증명

:::idea
측도가 $0$인 집합 전체를 울람 행렬의 "작은 집합"의 모임으로 씁니다. 그러면 측도가 $0$보다 크고 서로소인 집합이 $H(\mathbb{N})$만큼 많이 나오고, 유한 측도에는 그런 집합이 가산 개를 넘을 수 없습니다. (3)은 단사로 측도를 옮기고, (4)는 $[0, 1]$로 축약합니다.
:::

:::hint
전체의 측도가 $5$일 때, 서로소이고 측도가 $1/10$보다 큰 집합은 많아야 몇 개일까요?
:::

:::proof
"측도 (n)"은 [[measure|측도와 측도공간]]의 번호이다. 먼저 다음을 보인다.

(라) $\mu$가 집합 $X$ 위의 전체 측도이고 $N : \mathbb{N} \to \mathscr{P}(X)$가 모든 $n$에서 $\mu(N(n)) = 0$인 함수이면 $\mu\bigl(\bigcup_{n=1}^{\infty} N(n)\bigr) = 0$이다. $\mu$가 점에서 $0$이면 $X$의 모든 [[countably-infinite-set|가산]] 부분집합의 측도는 $0$이다.

앞의 것은 측도 (4)의 (i)과 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (2)에서 나온다. $A \subseteq X$가 가산이라 하자. $A = \emptyset$이면 (M1)에 의해 $\mu(A) = 0$이다. $A \ne \emptyset$이면 전사 $a : \mathbb{N} \to A$가 있고([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)), $N(n) = \{a(n)\}$에 앞의 것을 쓰면 $\mu(A) = 0$이다.

**1의 증명.** $W = H(\mathbb{N})$이라 하고 $e$를 $W$의 앞부분의 단사의 족이라 하자. $\mu$를 $W$ 위의 전체 측도로서 유한 측도이고 점에서 $0$인 것이라 하고, $\mu(W) \ne 0$이라 가정하자. $\mu(W)$는 $0$보다 큰 실수이다.

[[ulam-matrix|울람 행렬]]의 (3)을 $K = \mathbb{N}$과
$$
\mathcal{N} = \{A \in \mathscr{P}(W) : \mu(A) = 0\}
$$
에 쓴다. $\mathbb{N}$은 정렬할 수 있는 무한집합이다. 그 항목의 세 조건은 다음과 같이 성립한다. (가) $a \in W$이면 울람 행렬의 (2)에 의해 $|W_{\preceq a}| \le |\mathbb{N}|$이므로 $W_{\preceq a}$는 가산이고, $\mu$가 점에서 $0$이므로 (라)에 의해 $\mu(W_{\preceq a}) = 0$이다. (나) $\mu$가 측도이므로 (라)의 앞의 것이 이 조건이다. (다) $\mu(W) \ne 0$이라는 가정이다.

따라서 $k \in \mathbb{N}$과 $|D| = |W|$인 $D \subseteq W$가 있어, $(U(k, a))_{a \in D}$는 둘씩 서로소이고 모든 $a \in D$에서 $\mu(U(k, a)) > 0$이다. 자연수 $j$에 대하여
$$
\begin{aligned}
D_j = \Bigl\{&a \in D : \\
&\mu(U(k, a)) > \frac{1}{j}\Bigr\}
\end{aligned}
$$
라 하자.

$D_j$는 유한집합이다. 무한집합이라 하자. $D_j$는 정렬집합 $W$의 부분집합이므로 정렬할 수 있고, [[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (i)에 의해 $|\mathbb{N}| \le |D_j|$이다. $m > j\,\mu(W)$인 자연수 $m$을 잡으면([[archimedean-property|아르키메데스 성질]]) $D_j$의 서로 다른 원소 $a_1, \dots, a_m$이 있다. $U(k, a_1), \dots, U(k, a_m)$은 둘씩 서로소이므로 측도 (2)와 (1)의 (ii)에 의해
$$
\begin{aligned}
\mu(W) &\ge \sum_{i=1}^{m} \mu(U(k, a_i)) \\
&\ge \frac{m}{j} > \mu(W)
\end{aligned}
$$
가 되어 모순이다.

$a \in D$이면 $\mu(U(k, a))$는 $0$보다 큰 실수이므로(측도 (2)의 (iii)) $1/j$가 이보다 작은 자연수 $j$가 있다. 곧 $D = \bigcup_{j \in \mathbb{N}} D_j$이다. [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]의 (1)에 의해 $W$는 정칙이고, [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (1)에 의해 $|\mathbb{N}| < |W|$이다. $D_j$는 유한집합이므로 가산이고 $|D_j| \le |\mathbb{N}| < |W|$이다. [[regular-and-singular-cardinals|정칙과 특이]]의 (3)의 (iv)를 $I = \mathbb{N}$, $Z = W$에 쓰면 $|D| < |W|$가 되어 $|D| = |W|$에 어긋난다. 따라서 $\mu(W) = 0$이고, 측도 (2)에 의해 $\mu$는 영측도이다.

**2의 증명.** $\mathbb{R}$을 정렬할 수 있으면 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]의 (3)의 (ii)에 의해 $H(\mathbb{N})$의 앞부분의 단사의 족이 있다.

**3의 증명.** $g : X \to H(\mathbb{N})$을 단사, $\mu$를 $X$ 위의 전체 측도로서 유한 측도이고 점에서 $0$인 것이라 하자. 모든 $B \subseteq H(\mathbb{N})$에서 $g^{-1}(B) \in \mathscr{P}(X)$이므로 [[measure-examples|측도의 예]]의 (7)의 상측도 $g_*\mu$는 $H(\mathbb{N})$ 위의 전체 측도이고, $g_*\mu(H(\mathbb{N})) = \mu(X)$이므로 유한 측도이다. $g$가 단사이므로 $b \in H(\mathbb{N})$의 [[image-and-preimage|역상]] $g^{-1}(\{b\})$는 공집합이거나 원소가 하나인 집합이고, $g_*\mu(\{b\}) = 0$이다. (1)에 의해 $g_*\mu$는 영측도이므로 $\mu(X) = 0$이고, 측도 (2)에 의해 $\mu$는 영측도이다.

**4의 증명.** (CHω)가 성립하면 [[continuum-hypothesis|연속체 가설]]의 (3)에 의해 $\mathbb{R}$을 정렬할 수 있으므로 (2)의 증명에 의해 $H(\mathbb{N})$의 앞부분의 단사의 족이 있다. $|\mathbb{R}| = |H(\mathbb{N})|$이므로 $X = \mathbb{R}$로 둔 (3)이 첫 문장이다.

$\nu$가 둘째 문장의 전체 측도라 하자. $E = [0, 1]$이라 하고 $\nu$를 $E$로 축약한 측도 $\nu^E(B) = \nu(E \cap B)$를 생각하자([[measure-examples|측도의 예]]의 (6)의 (i)). $\nu^E(\mathbb{R}) = \nu([0, 1]) = 1$이므로 $\nu^E$는 유한 측도이고 영측도가 아니다. $x \in \mathbb{R}$이고 $\varepsilon > 0$이면 측도 (2)에 의해
$$
\begin{aligned}
\nu^E(\{x\}) &\le \nu(\{x\}) \\
&\le \nu([x, x + \varepsilon]) = \varepsilon
\end{aligned}
$$
이므로 $\nu^E(\{x\}) = 0$이다. 곧 $\nu^E$는 점에서 $0$이고, 이것은 첫 문장에 어긋난다.
:::

## 예시와 반례

:::example[가산집합 위에서]
$X = \mathbb{N}$이면 가정 없이도 (1)과 같은 결론이 나옵니다. 점에서 $0$인 전체 측도는 $\mathbb{N}$ 자신이 가산집합이므로 전체에서도 $0$입니다. $H(\mathbb{N})$은 가산이 아니어서 이 논증이 바로 통하지 않고, 울람 행렬이 그 틈을 메웁니다.
:::

:::counterexample[점에서 0 이라는 가정을 빼면]
$p \in H(\mathbb{N})$을 하나 잡고 $p \in A$이면 $\delta_p(A) = 1$, $p \notin A$이면 $\delta_p(A) = 0$이라 하면 $\delta_p$는 $H(\mathbb{N})$ 위의 전체 측도이고 유한 측도이지만 영측도가 아닙니다. $\delta_p(\{p\}) = 1$이므로 점에서 $0$이 아닙니다. 모든 부분집합을 잰다는 것만으로는 모순이 없습니다.
:::

:::counterexample[유한 측도라는 가정을 빼면]
$H(\mathbb{N})$의 앞부분의 단사의 족이 있다고 합시다. $A \subseteq H(\mathbb{N})$이 가산이면 $\mu(A) = 0$, 비가산이면 $\mu(A) = \infty$라 합시다. $H(\mathbb{N})$이 정칙이므로 가산 부분집합의 열의 합집합은 $H(\mathbb{N})$보다 작고, 따라서 가산입니다. 비가산인 항이 하나라도 있는 열에서는 합집합의 측도와 측도의 합이 모두 $\infty$입니다. 그래서 $\mu$는 점에서 $0$인 전체 측도이고 영측도가 아닙니다. $\mu(H(\mathbb{N})) = \infty$이므로 (1)과 어긋나지 않습니다.
:::

## 역사와 맥락

바르토신스키와 할바이젠의 논문은 바나흐와 쿠라토프스키가 1929년의 논문에서 $[0, 1]$의 모든 부분집합에서 정해지고 점에서 $0$이며 영측도가 아닌 유한 측도가 있는지를 물었고, 연속체 가설을 가정하면 없다는 것을 증명했다고 적습니다. 이어서 $\omega_1$ 위에는 그런 측도가 없다는 울람의 정리를 들고, 여기서도 연속체 가설 아래의 답이 나온다고 적습니다. $\omega_1$은 보통의 교재에서 가산 서수 전체를 가리키는 기호입니다.

## 확인 질문

:::check[(1)의 증명에서 (M2), 곧 σ-가법성은 어디에 쓰이는가?]
가산집합의 측도가 $0$이라는 것과, 측도가 $0$인 집합을 가산 개 합쳐도 $0$이라는 것에 쓰입니다. 앞의 것이 울람 행렬의 조건 (가), 뒤의 것이 조건 (나)입니다. $D_j$가 유한집합이라는 부분은 유한 개의 서로소인 집합만 더하므로 유한 가법성으로 충분합니다.
:::

:::check[(4)의 둘째 문장은 닫힌구간의 길이를 넓힌 측도가 전혀 없다는 뜻인가?]
아닙니다. $\mathbb{R}$의 모든 부분집합에서 값이 정해진 측도가 없다는 뜻이고, 그것도 (CHω)를 가정했을 때의 결론입니다. 더 작은 σ-대수 위의 측도에 관해서는 아무 말도 하지 않습니다.
:::
