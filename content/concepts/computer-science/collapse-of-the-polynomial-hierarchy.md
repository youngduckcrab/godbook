---
title: 다항 위계가 무너지는 경우
title_en: Collapse of the Polynomial Hierarchy
aliases: [다항 위계의 무너짐, 위계의 붕괴, collapse of the polynomial hierarchy, PH collapse]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
proof: full
summary: 다항 위계의 k 번째 단(k ≥ 1)에서 두 모임이 같으면, 한쪽이 다른 쪽에 포함되기만 해도, 그 위의 모든 단이 그 단과 같아진다. 그래서 P = NP 이면 위계 전체가 P 이고, NP = coNP 이면 위계 전체가 NP 이다. 위계 전체에 대하여 완전한 언어가 있어도 위계는 어떤 단에서 멈춘다.
requires: [polynomial-hierarchy, class-np, polynomial-time-reduction, np-complete-language, time-and-space-of-a-turing-machine, polynomial-time-function, mathematical-induction]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/PH/Collapse.lean:71 (SigmaP_succ_subset_SigmaP), 112 (PH_eq_SigmaP_of_PiP_subset_SigmaP), 136 (PH_eq_NP_of_coNP_subset_NP), 145 (PH_eq_P_of_NP_subset_P), 157 (PH_eq_SigmaP_of_SigmaP_succ_subset_SigmaP)"
    checked: original
    note: "출처도 (x, y) 의 짝에 대한 문제에 가정을 쓰고 같은 한정 기호 둘을 합친다. 출처는 모든 부호화에 대한 포함을 가정으로 두고, 이 항목은 언어의 모임 사이의 포함을 가정으로 둔다."
  - ref: barak-introduction-tcs
    loc: "lec_14_PvsNP.md:318–330 (가장 작은 회로), 333 (#PH-collapse-thm), 342–346 (증명의 생각), 350–376 (증명)"
    checked: original
    note: "P = NP 이면 한정 기호의 개수를 정한 문장을 다항 시간에 판정할 수 있다는 정리이다. 출처는 바깥 한정 기호를 하나씩 벗기며 귀납법을 쓴다. 이 항목의 (4)는 이것을 (2)와 (3)에서 얻는다. 예시 'P = NP 를 가정하고 최소 회로 판정하기'는 출처가 가장 작은 회로의 예를 들고 이 정리로 이어 가는 것과 같은 대상이고, 가정을 두 번 쓰는 셈은 342–346 줄의 설명과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\Sigma_k^{\mathrm{p}}$, $\Pi_k^{\mathrm{p}}$, $\mathsf{PH}$는 [[polynomial-hierarchy|다항 위계]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 언어의 모임 $\mathcal{C}$에 대한 $\mathcal{C}$ 완전은 [[np-complete-language|NP 완전 언어]]의 것이다. $k$는 수이다.

어떤 $k$에 대하여 $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$이면 다항 위계가 **$k$번째 단으로 무너진다**(collapses to the $k$-th level)고 한다.

다음이 성립한다.

1. (한쪽 포함) 다음 셋은 서로 같다.
   - (i) $\Sigma_k^{\mathrm{p}} \subseteq \Pi_k^{\mathrm{p}}$
   - (ii) $\Pi_k^{\mathrm{p}} \subseteq \Sigma_k^{\mathrm{p}}$
   - (iii) $\Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}$
2. (무너짐) $k \ge 1$이고 (1)의 세 조건 가운데 하나가 성립하면, $j \ge k$인 모든 $j$에서 $\Sigma_j^{\mathrm{p}} = \Pi_j^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$이고
   $$
   \mathsf{PH} = \Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}
   $$
   이다.
3. (무너진다는 것의 다른 말) $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$인 것은 정확히 $\Sigma_{k+1}^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$일 때이다. $k \ge 1$이면 이것은 $\Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}$인 것과도 같다.
4. (첫째 단과 그 아래) $\mathsf{P} = \mathsf{NP}$인 것은 정확히 $\mathsf{PH} = \mathsf{P}$일 때이다. $\mathsf{NP} = \mathsf{coNP}$인 것은 정확히 $\mathsf{PH} = \mathsf{NP}$일 때이다.
5. (완전한 언어) $B$가 입력 알파벳이고 $B$ 위의 언어 $K \subseteq B^*$가 $\mathsf{PH}$ 완전이라 하자. 그러면 $K \in \Sigma_k^{\mathrm{p}}$인 $k$가 있고, 그런 모든 $k$에서 $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$이다.

다항 위계가 어떤 단으로 무너지는지, 아니면 어느 단으로도 무너지지 않는지는 알려지지 않았다.
:::

:::english
$\Sigma_k^{\mathrm{p}}$, $\Pi_k^{\mathrm{p}}$ and $\mathsf{PH}$ are as in "the polynomial hierarchy"; $\mathsf{P}$ as in "polynomial-time functions"; $\mathsf{NP}$ and $\mathsf{coNP}$ as in "certificates and NP"; numbers and input alphabets as in "time and space of a Turing machine". Being $\mathcal{C}$-complete for a class $\mathcal{C}$ of languages is as in "NP-complete languages". $k$ is a number.

If $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$ for some $k$, we say that the polynomial hierarchy **collapses to the $k$-th level**.

The following hold.

1. (One inclusion) The following three are equivalent.
   - (i) $\Sigma_k^{\mathrm{p}} \subseteq \Pi_k^{\mathrm{p}}$
   - (ii) $\Pi_k^{\mathrm{p}} \subseteq \Sigma_k^{\mathrm{p}}$
   - (iii) $\Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}$
2. (Collapse) If $k \ge 1$ and one of the three conditions in (1) holds, then $\Sigma_j^{\mathrm{p}} = \Pi_j^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$ for all $j \ge k$, and
   $$
   \mathsf{PH} = \Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}.
   $$
3. (Collapse in other words) $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$ if and only if $\Sigma_{k+1}^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$. If $k \ge 1$, this is also equivalent to $\Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}$.
4. (The first level and below) $\mathsf{P} = \mathsf{NP}$ if and only if $\mathsf{PH} = \mathsf{P}$. $\mathsf{NP} = \mathsf{coNP}$ if and only if $\mathsf{PH} = \mathsf{NP}$.
5. (Complete languages) Let $B$ be an input alphabet and let the language $K \subseteq B^*$ over $B$ be $\mathsf{PH}$-complete. Then there is $k$ with $K \in \Sigma_k^{\mathrm{p}}$, and $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$ for every such $k$.

It is not known whether the polynomial hierarchy collapses to some level or to no level at all.
:::

## 직관

층마다 계단이 똑같이 생긴 건물을 떠올려 봅시다. 어느 층에서 계단을 올라갔는데 같은 층에 그대로 서 있다면, 다시 올라가도 같은 일이 일어납니다. 다항 위계에서 계단 하나는 한정 기호를 하나 더하는 일입니다. $k$번째 단에서 한정 기호를 더했는데 새로운 언어가 나오지 않으면, 그 위에서도 나오지 않습니다.

왜 그런지는 $k = 1$에서 보면 됩니다. $\mathsf{NP} = \mathsf{coNP}$라고 합시다. $\Sigma_2^{\mathrm{p}}$의 물음은 "어떤 $y$가 있어 모든 $z$에서 …"입니다. $y$를 입력에 적어 넣으면 남은 "모든 $z$에서 …"는 $\mathsf{coNP}$의 물음입니다. 가정에 의해 이것은 $\mathsf{NP}$의 물음이기도 하므로 "어떤 $z'$이 있어 …"로 고쳐 적을 수 있습니다. 그러면 "어떤 $y$가 있어, 어떤 $z'$이 있어 …"가 되고, 둘을 묶으면 "있다" 하나입니다.

$k \ge 1$이라는 조건은 마지막 단계에서 쓰입니다. 합칠 "있다"가 안쪽에 하나는 있어야 하기 때문입니다. $k = 0$이면 안쪽은 $\mathsf{P}$의 물음이고 한정 기호가 없습니다. 그래서 $\Sigma_0^{\mathrm{p}} = \Pi_0^{\mathrm{p}}$는 늘 성립하지만 거기에서 얻는 것이 없습니다.

이 정리는 두 방향으로 쓰입니다. $\mathsf{P} = \mathsf{NP}$를 가정하면 한정 기호를 몇 번 번갈아 쓴 물음이든 다항 시간에 풀립니다. 거꾸로 어떤 가정에서 위계가 무너진다는 결론이 나오면, 위계가 무너지지 않으리라고 믿는 사람에게는 그 가정을 의심할 이유가 됩니다. 이것은 믿음에 기댄 근거이고 증명은 아닙니다.

## 증명

:::idea
$\Sigma_{k+1}^{\mathrm{p}}$의 언어에서 첫 한정 기호를 떼면 입력과 첫 증명서를 묶은 단어의 언어가 $\Pi_k^{\mathrm{p}}$에 남는다. 이 언어에 가정을 써서 $\Sigma_k^{\mathrm{p}}$의 언어로 보고, 이어진 "있다" 둘을 합친다. 나머지는 여집합과 귀납법이다.
:::

:::hint[한쪽 포함에서 다른 쪽 얻기]
$\Sigma_k^{\mathrm{p}}$의 언어의 여집합은 어느 모임에 속하나요? 여집합을 두 번 잡으면 무엇이 되나요?
:::

:::hint[한 단 내려오기]
$L \in \Sigma_{k+1}^{\mathrm{p}}$에서 첫 증명서를 입력과 묶으면 남은 물음은 어느 모임의 언어인가요? 그 언어를 $\Sigma_k^{\mathrm{p}}$의 언어로 볼 수 있다면 "있다"가 몇 번 이어지나요?
:::

:::proof
[[polynomial-hierarchy|다항 위계]]의 번호는 "PH"를 붙여 인용한다.

**(1)** (iii)이면 (i)과 (ii)이다. (i)을 가정하자. $L \in \Pi_k^{\mathrm{p}}$이고 $L \subseteq A^*$라 하면, PH (5)를 $A^* - L$에 써서 $A^* - L \in \Sigma_k^{\mathrm{p}}$이다. (i)에 의해 $A^* - L \in \Pi_k^{\mathrm{p}}$이고, PH (5)에 의해 $L \in \Sigma_k^{\mathrm{p}}$이다. 따라서 (ii)이고, (i)과 (ii)에서 (iii)이다. (ii)를 가정하자. $L \in \Sigma_k^{\mathrm{p}}$이고 $L \subseteq A^*$라 하면, PH (5)에 의해 $A^* - L \in \Pi_k^{\mathrm{p}}$이다. (ii)에 의해 $A^* - L \in \Sigma_k^{\mathrm{p}}$이고, PH (5)에 의해 $L \in \Pi_k^{\mathrm{p}}$이다. 따라서 (i)이고 (iii)이다.

**(2)** (1)에 의해 $\Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}$이다. 먼저 다음을 보인다.

*한 단.* $j \ge 1$이고 $\Sigma_j^{\mathrm{p}} = \Pi_j^{\mathrm{p}}$이면 $\Sigma_{j+1}^{\mathrm{p}} = \Pi_{j+1}^{\mathrm{p}} = \Sigma_j^{\mathrm{p}}$이다. $L \in \Sigma_{j+1}^{\mathrm{p}}$이고 $L \subseteq A^*$라 하자. $A \cup \{0, 1\}$의 원소가 아닌 수 $c$를 하나 잡고 $B = A \cup \{0, 1, c\}$라 하자. PH (9)의 (iii)에 의해 수 $C$, $d$와 $\Pi_j^{\mathrm{p}}$에 속하는 $J \subseteq B^*$가 있어, $x \in L$인 것은 정확히 $|y| = C|x|^d + C$이고 $\langle x, y \rangle_c \in J$인 $y \in \{0, 1\}^*$가 있을 때이다. 가정에 의해 $J \in \Sigma_j^{\mathrm{p}}$이다. $j \ge 1$이므로 PH (9)의 (ii)에 의해 $L \in \Sigma_j^{\mathrm{p}}$이다. 따라서 $\Sigma_{j+1}^{\mathrm{p}} \subseteq \Sigma_j^{\mathrm{p}}$이다. $L \in \Pi_{j+1}^{\mathrm{p}}$이고 $L \subseteq A^*$이면 PH (5)에 의해 $A^* - L \in \Sigma_{j+1}^{\mathrm{p}} \subseteq \Sigma_j^{\mathrm{p}}$이고, 다시 PH (5)에 의해 $L \in \Pi_j^{\mathrm{p}} = \Sigma_j^{\mathrm{p}}$이다. 거꾸로 PH (6)에 의해 $\Sigma_j^{\mathrm{p}} \subseteq \Sigma_{j+1}^{\mathrm{p}} \cap \Pi_{j+1}^{\mathrm{p}}$이다.

$j \ge k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\Sigma_j^{\mathrm{p}} = \Pi_j^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$를 얻는다. $j = k$이면 가정이고, $j$에서 성립하면 "한 단"에 의해 $j + 1$에서도 성립한다. $L \in \mathsf{PH}$이면 $L \in \Sigma_j^{\mathrm{p}}$인 $j$가 있다. $j \le k$이면 PH (6)에 의해, $j \ge k$이면 방금 보인 것에 의해 $L \in \Sigma_k^{\mathrm{p}}$이다. $\Sigma_k^{\mathrm{p}} \subseteq \mathsf{PH}$는 정의이다.

**(3)** $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$이면 PH (6)에 의해 $\Sigma_k^{\mathrm{p}} \subseteq \Sigma_{k+1}^{\mathrm{p}} \subseteq \mathsf{PH} = \Sigma_k^{\mathrm{p}}$이므로 $\Sigma_{k+1}^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$이다. 거꾸로 $\Sigma_{k+1}^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$라 하자. $k \ge 1$이면 PH (6)에 의해 $\Pi_k^{\mathrm{p}} \subseteq \Sigma_{k+1}^{\mathrm{p}} = \Sigma_k^{\mathrm{p}}$이므로 (2)에 의해 $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$이다. $k = 0$이면 $\Sigma_1^{\mathrm{p}} = \Sigma_0^{\mathrm{p}}$이고, PH (4)에 의해 이것은 $\mathsf{NP} = \mathsf{P}$이다. [[class-np|증명서와 NP]]의 (6)의 (iv)에 의해 $\mathsf{NP} = \mathsf{coNP}$, 곧 $\Sigma_1^{\mathrm{p}} = \Pi_1^{\mathrm{p}}$이다. (2)를 $k = 1$로 쓰면 $\mathsf{PH} = \Sigma_1^{\mathrm{p}} = \Sigma_0^{\mathrm{p}}$이다.

$k \ge 1$일 때 $\Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}$이면 (2)에 의해 $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$이다. 거꾸로 $\mathsf{PH} = \Sigma_k^{\mathrm{p}}$이면 PH (6)에 의해 $\Pi_k^{\mathrm{p}} \subseteq \mathsf{PH} = \Sigma_k^{\mathrm{p}}$이고 (1)에 의해 $\Sigma_k^{\mathrm{p}} = \Pi_k^{\mathrm{p}}$이다.

**(4)** PH (4)에 의해 $\Sigma_0^{\mathrm{p}} = \mathsf{P}$, $\Sigma_1^{\mathrm{p}} = \mathsf{NP}$, $\Pi_1^{\mathrm{p}} = \mathsf{coNP}$이다. 첫째 말은 (3)의 첫 문장에 $k = 0$을, 둘째 말은 (3)의 둘째 문장에 $k = 1$을 넣은 것이다.

**(5)** $\mathsf{PH}$ 완전의 정의에 의해 $K \in \mathsf{PH}$이므로 $K \in \Sigma_k^{\mathrm{p}}$인 $k$가 있다. 그런 $k$를 아무것이나 잡자. PH (8)에 의해 $\Sigma_k^{\mathrm{p}}$는 [[polynomial-time-reduction|다항 시간 환원]]에 대하여 아래로 닫혀 있다. $K$가 $\mathsf{PH}$ 어려움이고 $K \in \Sigma_k^{\mathrm{p}}$이므로 [[np-complete-language|NP 완전 언어]]의 (3)의 (i)에 의해 $\mathsf{PH} \subseteq \Sigma_k^{\mathrm{p}}$이다.
:::

## 예시와 반례

:::example[P = NP 를 가정하고 최소 회로 판정하기]
출력이 $1$개인 회로 $C$에 대하여, 입력의 개수가 같고 더 작으면서 같은 함수를 계산하는 회로가 없는지를 묻는 언어는 $\Pi_2^{\mathrm{p}}$에 속합니다([[polynomial-hierarchy|다항 위계]]의 첫째 예시). $\mathsf{P} = \mathsf{NP}$라고 가정하면 (4)에 의해 이 언어는 $\mathsf{P}$에 속합니다.

증명을 따라가면 다음과 같이 됩니다. 두 회로의 부호 $e$, $e'$에 대하여 "값이 다른 입력 $x$가 있다"는 $\mathsf{NP}$의 물음이므로, 가정에 의해 $e$와 $e'$만 보고 다항 시간에 답하는 기계가 있습니다. 그러면 "값이 다른 입력이 없는 더 작은 $e'$이 있다"도 $\mathsf{NP}$의 물음이 되고, 가정을 한 번 더 쓰면 다항 시간에 답할 수 있습니다. 가정을 두 번 썼습니다.
:::

:::example[둘째 단에서 한쪽 포함만 아는 경우]
어떤 가정에서 $\Pi_2^{\mathrm{p}} \subseteq \Sigma_2^{\mathrm{p}}$를 증명했다고 합시다. "모든 $y$마다 $z$가 있어 …"로 적히는 물음을 언제나 "어떤 $u$가 있어 모든 $v$에서 …"로 고쳐 적을 수 있다는 뜻입니다. 반대쪽 포함은 (1)이 주므로 따로 증명하지 않아도 됩니다. (2)에 의해 $\mathsf{PH} = \Sigma_2^{\mathrm{p}}$입니다.
:::

:::counterexample[k = 0 인 경우]
(2)에서 $k \ge 1$이라는 조건을 빼면 $k = 0$일 때의 가정 $\Sigma_0^{\mathrm{p}} = \Pi_0^{\mathrm{p}}$는 늘 참입니다. 둘 다 $\mathsf{P}$이기 때문입니다. 그러니 그 조건을 뺀 정리가 참이라면 $\mathsf{PH} = \mathsf{P}$, 따라서 (4)에 의해 $\mathsf{P} = \mathsf{NP}$가 아무 가정 없이 나옵니다. $\mathsf{P} = \mathsf{NP}$인지는 알려지지 않았으므로, 적어도 이 증명으로 $k = 0$을 덮을 수는 없습니다. 증명에서 막히는 곳은 PH (9)의 (ii)입니다. 이것은 $k \ge 1$에서만 말합니다.
:::

## 확인 질문

:::check[$\Sigma_3^{\mathrm{p}} = \Sigma_2^{\mathrm{p}}$이면 $\Pi_5^{\mathrm{p}}$는 어떤 모임과 같나요?]
$\Sigma_2^{\mathrm{p}}$와 같습니다. (3)을 $k = 2$로 쓰면 $\Sigma_2^{\mathrm{p}} = \Pi_2^{\mathrm{p}}$이고, (2)에 의해 $j = 5$에서 $\Pi_5^{\mathrm{p}} = \Sigma_2^{\mathrm{p}}$입니다.
:::

:::check[$\Sigma_2^{\mathrm{p}} = \Pi_2^{\mathrm{p}}$라는 것만 알 때 $\mathsf{NP} = \mathsf{coNP}$라고 말할 수 있나요?]
이 정리로는 말할 수 없습니다. (2)는 $j \ge 2$인 단에 대해서만 말하고, 그 아래의 단에 대해서는 말하지 않습니다. 무너짐은 위로만 전해집니다. 거꾸로 $\mathsf{NP} = \mathsf{coNP}$이면 $\Sigma_2^{\mathrm{p}} = \Pi_2^{\mathrm{p}}$입니다.
:::
