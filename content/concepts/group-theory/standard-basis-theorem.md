---
title: 표준 폴리타블로이드 기저
title_en: Standard basis theorem for Specht representations
aliases: [표준 기저 정리, 슈페히트 표현의 차원, 표준 폴리타블로이드, standard basis theorem, standard polytabloids, dimension of the Specht module]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 표준 타블로의 폴리타블로이드들은 슈페히트 표현 S^λ 의 기저이다. 따라서 S^λ 의 차원은 모양이 λ 인 표준 타블로의 개수 f^λ 이다. 일차독립은 앞항 보조정리에서 얻고, 개수가 모자라지 않는다는 것은 f^λ 의 제곱의 합과 기약 표현의 차원의 제곱의 합이 모두 n! 이라는 데서 얻는다.
requires: [integer-partition, standard-young-tableau, semistandard-young-tableau, robinson-schensted-correspondence, order-of-symmetric-group, sum-over-a-finite-set-in-an-abelian-group, young-permutation-representation, column-sign-operator, specht-representation, irreducible-representations-of-symmetric-group, leading-tabloid-lemma, irreducible-representation, character-of-a-representation, irreducible-characters, regular-representation-decomposition, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, complex-field, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.4.1. Definition and examples, Example 5.4.2 (pp.287–288); 5.4.3. More examples, Example 5.4.7 (pp.293–294); 5.7.1. Introduction and main result, Definition 5.7.2, Example 5.7.3, Theorem 5.7.4 (p.335); 5.9.1. The theorem, Theorem 5.9.1 (p.361); 5.9.4. Proof of the standard basis theorem (pp.369–373); 5.9.6. The rank of S λ, Lemma 5.9.17 (pp.376–377); 5.12.5. A combinatorial consequence, Corollary 5.12.18, Example 5.12.19 (p.426)"
    checked: original
    note: "Theorem 5.9.1 이 (1), Lemma 5.9.17 이 (2)의 첫 등식이다. 출처는 기운 영 그림과 임의의 가환환 위에서 증명하고, 모든 폴리타블로이드가 표준인 것의 일차결합임을 가넷 관계로 보인다(5.9.4 의 Proposition 5.9.14). 이 항목은 그 대신 개수를 센다. f^λ 의 제곱의 합이 n! 이라는 것은 Corollary 5.12.18 이고 출처는 군환의 영 대칭자로 얻는다. Example 5.12.19 가 n = 4 인 경우를 셈하고, Example 5.7.3 은 모양 (2, 2)의 두 표준 폴리타블로이드를 적는다. '표준이 아닌 타블로의 폴리타블로이드'의 끝에 있는 모양 (2, 2)의 두 타블로가 이것과 같고, Example 5.4.7 이 그 둘을 기저로 적는다. 같은 예시의 모양 (2, 1)인 타블로 u 의 폴리타블로이드는 Example 5.4.2 가 셈한 것이고, 그 예의 끝은 모양 (n − 1, 1)의 폴리타블로이드를 두 기저벡터의 차로 적는다. '$S^{(3, 1)}$의 세 벡터'는 그것의 n = 4 인 경우에서 기저를 골라낸 것이다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "2.2. Garnir relations and the Standard Basis Theorem, Theorem 2.1 (p.4)"
    checked: original
    note: "Theorem 2.1 의 (ii)가 정수 계수로 한 (1)이다. 기운 모양에서 진술하고, 가넷 관계를 쓰는 다른 문헌의 증명을 가리킨다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12 Representations of Sn, Theorem 4.36 (p.58), Example 4.37 (pp.58–59)"
    checked: original
    note: "Example 4.37 은 분할 (n), (1ⁿ)과 (2, 1), (2, 2), (3, 1), (2, 1, 1)의 기약 표현이 무엇인지 적는다. 거기서 읽히는 차원이 (3)의 n = 3, 4 인 경우이다. 출처는 슈페히트 표현을 군환의 왼쪽 아이디얼로 정의한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 [[integer-partition|분할]]이다. 표준 타블로와 그 개수 $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 폴리타블로이드 $\mathbf{e}_t$와 슈페히트 표현 $S^\lambda$, 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. $S_n$의 항등원을 $e$로 쓴다. 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 차원 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]], 기약 표현은 [[irreducible-representation|기약 표현]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

표준 $\lambda$-타블로 $t$의 폴리타블로이드 $\mathbf{e}_t$를 **표준 폴리타블로이드**(standard polytabloid)라 한다.

다음이 성립한다.

1. (기저) $m = f^\lambda$이고 $t_1, \dots, t_m$이 표준 $\lambda$-타블로를 겹치지 않게 모두 늘어놓은 열이면, $\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_m}$은 $\mathbb{C}$ 위에서 $S^\lambda$의 기저이다. 따라서 $S^\lambda$의 모든 벡터, 특히 모든 $\lambda$-타블로의 폴리타블로이드는 표준 폴리타블로이드의 일차결합으로 정확히 한 가지로 적힌다.
2. (차원) $\dim_{\mathbb{C}} S^\lambda = f^\lambda$이고 $\chi^\lambda(e) = f^\lambda$이다.
3. (작은 대칭군) $n = 3, 4, 5$일 때 $S_n$의 기약 표현의 차원은 다음과 같다. 분할은 [[integer-partition|수의 분할과 합성열]]의 (6)의 차례로 적었다.
   - $n = 3$: $S^{(3)}$, $S^{(2, 1)}$, $S^{(1^3)}$은 $1$, $2$, $1$차원이다.
   - $n = 4$: $S^{(4)}$, $S^{(3, 1)}$, $S^{(2^2)}$, $S^{(2, 1^2)}$, $S^{(1^4)}$은 $1$, $3$, $2$, $3$, $1$차원이다.
   - $n = 5$: $S^{(5)}$, $S^{(4, 1)}$, $S^{(3, 2)}$, $S^{(3, 1^2)}$, $S^{(2^2, 1)}$, $S^{(2, 1^3)}$, $S^{(1^5)}$은 $1$, $4$, $5$, $6$, $5$, $4$, $1$차원이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number and $\lambda$ a partition of $n$. Standard tableaux and their number $f^\lambda$, the polytabloid $\mathbf{e}_t$, the Specht representation $S^\lambda$ and its character $\chi^\lambda$ are as in their entries. The identity of $S_n$ is written $e$. Bases, the dimension $\dim_{\mathbb{C}}$ and irreducible representations are as in their entries, and real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

The polytabloid $\mathbf{e}_t$ of a standard $\lambda$-tableau $t$ is called a **standard polytabloid**.

The following hold.

1. (Basis) If $m = f^\lambda$ and $t_1, \dots, t_m$ is a list, without repetition, of all standard $\lambda$-tableaux, then $\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_m}$ is a basis of $S^\lambda$ over $\mathbb{C}$. Hence every vector of $S^\lambda$, in particular the polytabloid of every $\lambda$-tableau, is a linear combination of standard polytabloids in exactly one way.
2. (Dimension) $\dim_{\mathbb{C}} S^\lambda = f^\lambda$ and $\chi^\lambda(e) = f^\lambda$.
3. (Small symmetric groups) For $n = 3, 4, 5$ the dimensions of the irreducible representations of $S_n$ are as follows. The partitions are written in the order of (6) of the entry on partitions.
   - $n = 3$: $S^{(3)}$, $S^{(2, 1)}$, $S^{(1^3)}$ have dimensions $1$, $2$, $1$.
   - $n = 4$: $S^{(4)}$, $S^{(3, 1)}$, $S^{(2^2)}$, $S^{(2, 1^2)}$, $S^{(1^4)}$ have dimensions $1$, $3$, $2$, $3$, $1$.
   - $n = 5$: $S^{(5)}$, $S^{(4, 1)}$, $S^{(3, 2)}$, $S^{(3, 1^2)}$, $S^{(2^2, 1)}$, $S^{(2, 1^3)}$, $S^{(1^5)}$ have dimensions $1$, $4$, $5$, $6$, $5$, $4$, $1$.

For computations and inequalities with integers the proof uses (Z1)–(Z3) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

$S^\lambda$는 $n!$개의 폴리타블로이드가 생성하는 공간입니다. 이 정리는 그 가운데 글자가 행과 열을 따라 커지는 것만 남겨도 되고, 남긴 것에는 더 뺄 것이 없다고 말합니다. 표현의 차원이 표를 채우는 방법의 수가 됩니다.

증명은 두 가지 셈을 맞추어 봅니다. 앞항 보조정리는 표준 폴리타블로이드가 일차독립이라는 것, 곧 $f^\lambda \le \dim_{\mathbb{C}} S^\lambda$를 줍니다. 분할마다 이 부등식이 있습니다. 한편 로빈슨–셴스테드 대응은 $f^\lambda$의 제곱의 합이 $n!$이라고 하고, 표현론은 기약 표현의 차원의 제곱의 합이 군의 원소의 개수 $n!$이라고 합니다. 작거나 같은 수들의 제곱을 더해 같은 값이 나왔으므로 모자란 곳이 하나도 없습니다. 조각마다 무게가 모자랄 수는 있어도 넘칠 수는 없는 물건들을 모두 달았더니 전체 무게가 정확히 맞은 것과 같습니다.

이 증명은 표준이 아닌 타블로의 폴리타블로이드를 표준인 것으로 적는 방법을 알려 주지 않습니다. 적을 수 있다는 것만 알려 줍니다.

## 증명

:::idea
$\alpha = (1^n)$일 때의 앞항 보조정리로 $f^\lambda \le \dim_{\mathbb{C}} S^\lambda$를 얻고, 양쪽의 제곱을 모든 $\lambda$에서 더한다.
:::

:::hint
내용이 $(1^n)$인 준표준 타블로는 무엇인가? 이때 $S_\alpha$는 어떤 부분군인가?
:::

:::hint
$\sum_{\lambda} (f^\lambda)^2$과 $\sum_{\lambda} (\dim_{\mathbb{C}} S^\lambda)^2$을 각각 구한다. 어느 $\lambda$ 하나에서 $f^\lambda < \dim_{\mathbb{C}} S^\lambda$이면 어떻게 되는가?
:::

:::proof
**일차독립.** [[leading-tabloid-lemma|앞항 보조정리]]를 $\alpha = (1^n)$에 쓴다. 내용이 $(1^n)$인 준표준 타블로는 $1, \dots, n$이 한 번씩 나오므로 단사이고, [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (1)에 의해 표준 $\lambda$-타블로이다. 거꾸로 표준 $\lambda$-타블로는 정의에 의해 내용이 $(1^n)$인 준표준 타블로이다. 그런 $T$에서 앞항 보조정리의 (1)에 의해 $t_T = T$이고, [[young-permutation-representation|영 부분군과 순열 표현]]의 (7)의 (ii)에 의해 $S_{(1^n)} = \{e\}$이므로 $\mathbf{v}_T = \mathbf{e}_T$이다. 따라서 앞항 보조정리의 (6)에 의해 $\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_m}$은 $S^\lambda$ 안의 일차독립인 열이다. 길이가 $f^\lambda$이므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해
$$
f^\lambda \le \dim_{\mathbb{C}} S^\lambda
$$
이다. $\lambda$는 $n$의 아무 분할이므로 이 부등식은 모든 분할에서 성립한다.

**제곱의 합.** 아래에서 합은 $n$의 분할 $\lambda$ 전체에 걸친 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이고, $d_\lambda = \dim_{\mathbb{C}} S^\lambda$로 쓴다. [[robinson-schensted-correspondence|로빈슨–셴스테드 대응]]의 (4)에 의해 $\sum_{\lambda} (f^\lambda)^2 = n!$이다. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (5)에 의해 $\lambda$를 $\chi^\lambda$로 보내는 것은 $n$의 분할 전체에서 $\operatorname{Irr}(S_n)$으로 가는 전단사이고, $\chi^\lambda$를 지표로 갖는 표현의 차원은 $d_\lambda$이다. 따라서 [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)와 [[order-of-symmetric-group|대칭군의 위수]]에 의해 $\sum_{\lambda} d_\lambda^2 = |S_n| = n!$이다. 두 식을 빼면
$$
\sum_{\lambda} \bigl(d_\lambda^2 - (f^\lambda)^2\bigr) = 0
$$
이다. $0 \le f^\lambda \le d_\lambda$이므로 각 항은 $(d_\lambda - f^\lambda)(d_\lambda + f^\lambda) \ge 0$이다. 어느 분할 $\mu$에서 항이 $0$보다 크면 나머지 항들의 합이 $0$ 이상이므로 전체의 합이 $0$보다 커서 어긋난다. 따라서 모든 항이 $0$이다. $f^\lambda \ge 1$([[standard-young-tableau|표준 영 타블로와 그 개수]]의 (3))이므로 $d_\lambda + f^\lambda > 0$이고, 모든 $\lambda$에서 $d_\lambda = f^\lambda$이다.

**(1)과 (2).** $\dim_{\mathbb{C}} S^\lambda = f^\lambda$이고 $\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_m}$은 길이가 이 차원과 같은 일차독립인 열이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $S^\lambda$의 기저이다. 한 가지로만 적힌다는 것은 기저의 좌표가 하나뿐이라는 것이다. [[irreducible-characters|기약 지표 전체]]의 (4)에 의해 $\chi^\lambda(e)$는 $S^\lambda$의 차원이다.

**(3).** (2)와 표준 영 타블로와 그 개수의 (6)의 값이다. $S_n$의 기약 표현이 이것들뿐이라는 것은 대칭군의 기약 표현의 분류의 (5)이다.
:::

## 예시와 반례

:::example[표준이 아닌 타블로의 폴리타블로이드]
$\lambda = (2, 1)$이면 표준 타블로는 첫째 행이 $1, 2$인 $t_1$과 첫째 행이 $1, 3$인 $t_2$입니다. 단어를 글자를 이어 적어 나타내면
$$
\begin{aligned}
\mathbf{e}_{t_1} &= e_{112} - e_{211}, \\
\mathbf{e}_{t_2} &= e_{121} - e_{211}
\end{aligned}
$$
이고, 이것이 $2$차원 공간 $S^{(2, 1)}$의 기저입니다. 첫째 행이 $2, 1$이고 둘째 행이 $3$인 타블로 $u$는 표준이 아닙니다. $\operatorname{row}_u = 112$이고 열 안정자는 $\{e, (2\ 3)\}$이므로
$$
\begin{aligned}
\mathbf{e}_u &= e_{112} - e_{121} \\
&= \mathbf{e}_{t_1} - \mathbf{e}_{t_2}
\end{aligned}
$$
입니다. 모양이 $(2, 2)$이면 표준 타블로는 첫째 행이 $1, 2$인 것과 $1, 3$인 것 둘이고, $S^{(2^2)}$도 $2$차원입니다. 단어 $6$개로 된 $M^{(2^2)}$ 안의 $2$차원 부분공간입니다.
:::

:::example[$S^{(3, 1)}$의 세 벡터]
첫째 열에 $1$과 $x$가 있는 모양 $(3, 1)$의 표준 타블로는 $x = 2, 3, 4$마다 하나입니다. $x$번째 글자만 $2$인 단어를 $w_x$라 하면 그 폴리타블로이드는 $e_{w_x} - e_{w_1}$입니다. $x = 2, 3, 4$의 세 벡터는 값의 합이 $0$인 함수들의 $3$차원 공간의 기저입니다. 둘째 행에 $x$, 그 위에 $y$를 적은 타블로의 폴리타블로이드 $e_{w_x} - e_{w_y}$는 $y \ne 1$, $x \ne 1$이면 $(e_{w_x} - e_{w_1}) - (e_{w_y} - e_{w_1})$로 적힙니다.
:::

:::counterexample[열만 커지는 타블로로는 너무 많다]
행의 조건을 빼면 일차독립이 깨집니다. $\lambda = (2, 1)$에서 열을 따라 커지는 타블로는 첫째 열이 $1, 2$인 것, $1, 3$인 것, $2, 3$인 것의 셋입니다. 그 폴리타블로이드는 차례로 $e_{121} - e_{211}$, $e_{112} - e_{211}$, $e_{112} - e_{121}$이고, 셋째는 둘째에서 첫째를 뺀 것입니다. $S^{(2, 1)}$의 차원은 $2$이므로 셋이 일차독립일 수는 없습니다.
:::

## 확인 질문

:::check[$S^\lambda$와 $S^{\lambda'}$의 차원은 어떤 사이인가?]
같습니다. (2)에 의해 두 차원은 $f^\lambda$와 $f^{\lambda'}$이고, 표준 영 타블로와 그 개수의 (4)에 의해 두 수는 같습니다. $n = 5$에서 $(3, 2)$와 $(2^2, 1)$이 모두 $5$차원인 것이 그 예입니다.
:::

:::check[$S_5$의 기약 표현의 차원의 제곱을 더하면 얼마인가?]
(3)의 값으로 $1 + 16 + 25 + 36 + 25 + 16 + 1 = 120 = 5!$입니다. 증명에서 쓴 두 셈이 $n = 5$에서 맞는다는 것을 확인한 셈입니다.
:::
