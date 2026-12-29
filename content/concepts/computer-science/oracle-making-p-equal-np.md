---
title: P 와 NP 가 같아지는 신탁
title_en: An Oracle Making P Equal to NP
aliases: [같게 하는 신탁, PSPACE 완전 신탁, TQBF 신탁, collapsing oracle, oracle with P equal NP, PSPACE-complete oracle]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: PSPACE 완전인 언어 B 를 신탁으로 쓰면 P^B 의 언어와 NP^B 의 언어와 PSPACE 의 언어가 모두 같다. 다항 공간의 문제는 신탁에 한 번 물으면 풀리고, 거꾸로 신탁의 답은 다항 공간 안에서 직접 계산할 수 있으므로 증명서를 모두 확인하는 일도 다항 공간 안에서 끝난다. 참인 한정 논리식의 언어 TQBF 가 그런 신탁이다.
requires: [oracle-turing-machine, iteration-in-bounded-space, space-complexity-classes, space-hierarchy-theorem, quantified-boolean-formula, tqbf-is-pspace-complete, np-complete-language, polynomial-time-reduction, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, time-and-space-of-a-turing-machine, class-np, formal-language, prime-power-divisors, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/Oracle/Collapse.lean:62 (PSPACE_subset_PWithOracle), 67 (PWithOracle_eq_PSPACE), 72 (NPWithOracle_eq_PSPACE), 79 (PWithOracle_eq_NPWithOracle), 86 (PWithOracle_image_TQBF_eq_NPWithOracle); Oracle/Space.lean:85 (mem_PSPACE_of_isVerifier), 106 (ComputableInPolyTimeWithOracle.exists_computableInO), 124 (PWithOracle_subset_PSPACE), 132 (NPWithOracle_subset_PSPACE); Space/Closure.lean:158 (setOf_exists_mem_PSPACE)"
    checked: original
    note: "Oracle/Space.lean 과 Space/Closure.lean 도 Classes 폴더 아래에 있다. 모든 PSPACE 완전 언어에 대해 진술하고, 증명서를 다항 공간 안에서 모두 확인하는 길이 이 항목과 같다. 다만 출처는 증명서의 후보를 늘어놓는 일을 두 걸음 안의 도달 가능성으로 바꾸어 새비치의 알고리즘을 깊이 1 로 쓰고(Space/Closure.lean:158), 이 항목은 증명서를 차례로 보는 되풀이를 쓴다. 출처는 신탁을 0 과 1 의 단어의 집합으로 두고 신탁 기계의 명령을 하나씩 흉내 낸다. 이 항목은 아무 입력 알파벳 위의 신탁을 허용하고, 신탁 되풀이의 한 걸음을 다항 공간 걸음으로 바꾼다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:31913 (Baker–Gill–Solovay), 31955–31977 (같아지는 신탁의 증명), 32059–32101 (물음 하나를 따라가는 예), 32283–32287, 32317–32323 (연습문제)"
    checked: original
    note: "출처의 정리는 P^B 와 NP^B 가 다른 신탁 B 도 함께 말한다. 이 항목은 같아지는 쪽만 다룬다. 출처는 비결정적 다항 공간을 거쳐 새비치의 정리를 쓰고, 이 항목은 증명서를 차례로 모두 보아 새비치의 정리를 쓰지 않는다. 예시 '많은 물음을 물음 하나로'는 출처의 예와 같은 발상이다. 반례 '신탁이 다항 공간 밖에 있으면'은 신탁이 PSPACE 에 속하지 않을 때 포함 관계의 사슬이 어디에서 끊어지는지를 묻는 연습문제(32317 줄)와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
신탁, $\mathsf{P}^B$와 $\mathsf{NP}^B$는 [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 것이다. $\mathsf{PSPACE}$는 [[space-complexity-classes|공간 복잡도 모임]], 다항 공간 걸음으로 판정된다는 것은 [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]], $\mathcal{C}$ 어려움과 $\mathcal{C}$ 완전은 [[np-complete-language|NP 완전 언어]]의 것이고, $\mathcal{C} = \mathsf{PSPACE}$일 때 PSPACE 어려움, PSPACE 완전이라 한다. $\mathrm{TQBF}$와 그 알파벳 $G_{\mathrm{Q}}$는 [[quantified-boolean-formula|한정 기호가 붙은 명제 논리식]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다.

$E$는 입력 알파벳이고 $B \subseteq E^*$는 신탁으로 쓰는 언어이다. 언어 $L$이 $\mathsf{P}^B$에 속한다는 것은 $L \subseteq A^*$인 어떤 입력 알파벳 $A$에 대하여 $A^*$의 부분집합으로서 $L \in \mathsf{P}^B$라는 것이다. 이 말은 $L \subseteq A^*$인 $A$를 어떻게 잡아도 같고, $A$와 $E$ 사이에는 아무 조건도 두지 않는다.

다음이 성립한다.

1. (물음을 계산으로 바꾸기) $B \in \mathsf{PSPACE}$라 하자. $A$, $F$가 입력 알파벳이고 $0, 1 \in F$, $m \ge 0$이며 $R \subseteq A^* \times (F^*)^m$이 $\mathsf{P}^B$에 속하면, $R$은 $A^* \times (F^*)^m$ 위에서 다항 공간 걸음으로 판정된다.
2. (다항 공간의 신탁) 다음 셋은 서로 같다.
   - (i) $B \in \mathsf{PSPACE}$이다.
   - (ii) $\mathsf{P}^B$에 속하는 언어는 모두 $\mathsf{PSPACE}$에 속한다.
   - (iii) $\mathsf{NP}^B \subseteq \mathsf{PSPACE}$이다.
3. (어려운 신탁) $E$ 위의 언어 $B$가 PSPACE 어려움이면 $\mathsf{PSPACE}$에 속하는 언어는 모두 $\mathsf{P}^B$에 속한다.
4. (같아진다) $E$ 위의 언어 $B$가 PSPACE 완전이라 하자. 모든 언어 $L$에 대하여 $L \in \mathsf{P}^B$, $L \in \mathsf{NP}^B$, $L \in \mathsf{PSPACE}$는 서로 같은 말이다. 곧 언어만 보면
   $$
   \mathsf{P}^B = \mathsf{NP}^B = \mathsf{PSPACE}
   $$
   이다.
5. (신탁의 예) $B = \mathrm{TQBF}$이면 (4)의 결론이 성립한다. $B = G_{\mathrm{Q}}^* - \mathrm{TQBF}$일 때도 그렇고, $\varphi : G_{\mathrm{Q}}^* \to \{0, 1\}^*$가 [[polynomial-time-reduction|다항 시간 환원]]의 (6)의 준동형일 때 $\{0, 1\}$ 위의 언어 $B = \varphi(\mathrm{TQBF})$에서도 그렇다.
:::

:::english
Oracles, $\mathsf{P}^B$ and $\mathsf{NP}^B$ are as in "oracle Turing machine". $\mathsf{PSPACE}$ is as in "space complexity classes", being decided by a polynomial-space step as in "iteration and recursion in bounded space", and $\mathcal{C}$-hard and $\mathcal{C}$-complete as in "NP-complete language"; for $\mathcal{C} = \mathsf{PSPACE}$ we say PSPACE-hard and PSPACE-complete. $\mathrm{TQBF}$ and its alphabet $G_{\mathrm{Q}}$ are as in "quantified Boolean formula", numbers and input alphabets as in "time and space of a Turing machine", words and languages as in "languages and operations on languages".

$E$ is an input alphabet and $B \subseteq E^*$ is a language used as an oracle. That a language $L$ belongs to $\mathsf{P}^B$ means that $L \in \mathsf{P}^B$ as a subset of $A^*$ for some input alphabet $A$ with $L \subseteq A^*$. This does not depend on the choice of $A$ with $L \subseteq A^*$, and no condition is imposed relating $A$ and $E$.

The following hold.

1. (Replacing queries by computation) Let $B \in \mathsf{PSPACE}$. If $A$, $F$ are input alphabets with $0, 1 \in F$, $m \ge 0$, and $R \subseteq A^* \times (F^*)^m$ belongs to $\mathsf{P}^B$, then $R$ is decided on $A^* \times (F^*)^m$ by a polynomial-space step.
2. (Oracles in polynomial space) The following three are equivalent.
   - (i) $B \in \mathsf{PSPACE}$.
   - (ii) Every language in $\mathsf{P}^B$ belongs to $\mathsf{PSPACE}$.
   - (iii) $\mathsf{NP}^B \subseteq \mathsf{PSPACE}$.
3. (Hard oracles) If the language $B$ over $E$ is PSPACE-hard, then every language in $\mathsf{PSPACE}$ belongs to $\mathsf{P}^B$.
4. (Collapse) Let the language $B$ over $E$ be PSPACE-complete. For every language $L$, the statements $L \in \mathsf{P}^B$, $L \in \mathsf{NP}^B$ and $L \in \mathsf{PSPACE}$ are equivalent. That is, as far as languages are concerned,
   $$
   \mathsf{P}^B = \mathsf{NP}^B = \mathsf{PSPACE} .
   $$
5. (Examples of such oracles) The conclusion of (4) holds for $B = \mathrm{TQBF}$. It also holds for $B = G_{\mathrm{Q}}^* - \mathrm{TQBF}$, and for the language $B = \varphi(\mathrm{TQBF})$ over $\{0, 1\}$ when $\varphi : G_{\mathrm{Q}}^* \to \{0, 1\}^*$ is a homomorphism as in (6) of "polynomial-time reduction".
:::

## 직관

두 사람이 시험을 봅니다. 한 사람은 스스로 답을 찾아야 하고, 다른 사람은 누가 건네준 답이 맞는지 확인하기만 하면 됩니다. 두 사람에게 아주 유능한 조수를 하나씩 붙여 주면 어떻게 될까요? 조수가 "맞는 답이 있는가"라는 물음까지 대신 풀어 줄 만큼 유능하면, 답을 건네받는 이점이 사라집니다. 스스로 찾아야 하는 사람도 조수에게 한 번 물으면 되기 때문입니다. 여기에서 조수가 신탁 $B$이고, 답을 확인하는 사람이 풀 수 있는 문제의 모임이 $\mathsf{NP}^B$입니다.

조수가 유능하기만 하면 되는 것은 아닙니다. 조수가 유능해지면 확인하는 사람이 다룰 수 있는 문제도 함께 어려워지기 때문입니다. 조수는 "조수의 도움을 받아 확인할 수 있는 답이 있는가"라는 물음에도 답할 수 있어야 합니다. PSPACE 완전인 언어는 이 두 가지 요구를 함께 채웁니다. (3)은 조수가 다항 공간의 문제를 모두 풀어 준다는 것이고, (2)는 조수의 도움을 받아도 다항 공간 밖으로는 나가지 못한다는 것입니다. 두 사람은 모두 $\mathsf{PSPACE}$에서 만납니다.

(2)가 성립하는 까닭은 공간을 다시 쓸 수 있다는 데 있습니다. 신탁에 묻는 대신 답을 직접 계산합니다. 시간은 아주 오래 걸릴 수 있지만, 묻는 단어가 짧으므로 칸은 다항식만큼이면 됩니다. 한 물음의 계산이 끝나면 답 하나만 남기고 칸을 모두 비워 다음 물음에 씁니다. 증명서를 하나씩 모두 확인하는 일도 같은 방식으로 합니다.

이 정리는 $\mathsf{P} = \mathsf{NP}$를 증명하지 않습니다. 신탁이 붙은 세계 하나에서 두 모임이 같다는 것입니다. 다만 $\mathsf{P} \ne \mathsf{NP}$를 증명하려는 사람은 이 세계를 염두에 두어야 합니다. 모든 기계에 똑같은 신탁을 붙여도 그대로 통하는 논증이 있습니다. 이를테면 "스스로 풀 수 있으면 증명서를 보지 않고 확인할 수 있다"는 논증은 어느 신탁에서나 통하고, [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (6)의 (iii)이 그것을 말합니다. $\mathsf{P} \ne \mathsf{NP}$의 증명은 이런 종류의 논증만으로 이루어질 수 없습니다. 그랬다면 $B = \mathrm{TQBF}$에서도 두 모임이 달랐을 것이기 때문입니다. "그대로 통한다"를 정확히 정의하지 않았으므로 이것도 정리가 아니라 뜻풀이입니다.

## 증명

:::idea
$\mathsf{PSPACE} \subseteq \mathsf{P}^B$는 환원하고 한 번 묻는 것으로 충분하다. $\mathsf{NP}^B \subseteq \mathsf{PSPACE}$는 신탁 되풀이의 한 걸음마다 물음의 답을 다항 공간 안에서 직접 계산하고, 증명서를 차례로 모두 보면 된다.
:::

:::hint
$\mathsf{P}^B$에 속하는 관계에는 신탁 되풀이가 있다. 그 단어 $z_j$의 길이는 얼마까지 커지는가? 묻는 단어 $u(z_j)$의 길이는 어떤가?
:::

:::hint
되풀이를 정해진 횟수만큼 하려면 남은 횟수만큼 $1$을 적은 단어를 하나 더 둔다. 되풀이하는 횟수는 공간의 상한에 나오지 않는다.
:::

:::hint
$\mathsf{NP}^B$의 증명서는 길이가 $p(|x|)$ 이하이고, 모든 단어를 차례로 보는 도구는 길이가 똑같은 단어만 본다. 짧은 증명서의 뒤에 무엇을 붙이면 될까?
:::

:::proof
[[oracle-turing-machine|신탁이 있는 튜링 기계]]의 번호는 "OM", [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 번호는 "IT", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF"를 붙여 인용한다. 다항 공간 걸음을 잇고, 갈라지고, 대입하고, 논리 연산을 하는 것은 IT (1)의 (ii)–(vi)이고, 그 결과가 다시 다항 공간 걸음이라는 것은 IT (4)의 (i)이다. 정의역을 줄여도 된다는 것은 IT (1)의 (i)이다. $\mathsf{FP}$의 원소와 $\mathsf{P}$에 속하는 관계를 다항 공간 걸음으로 얻고 판정하는 것은 IT (3)의 (iv)이다.

진술의 앞머리에서 $L \in \mathsf{P}^B$가 $A$에 달려 있지 않다는 것은 OM (6)의 (i)이다.

**(1)** *준비.* $\vec{x} = (x, w) \in A^* \times (F^*)^m$의 길이를 $n = |x| + |w|$라 하자. OM (5)에 의해 $R$의 $B$에 대한 신탁 되풀이 $(a, s_0, s_1, u, G, \pi)$가 있다. $a$, $s_0$, $s_1$의 값은 입력 알파벳 $D$ 위의 단어이고, $u$의 값은 입력 알파벳 $D'$ 위의 단어이다. $N = \pi(n)$으로 두면 신탁 되풀이의 단어 $z_0 = a(\vec{x})$, $z_{j+1} = \sigma^B(z_j)$에 대하여 $0 \le j \le N$에서 $|z_j| \le N$이고, $\vec{x} \in R$인 것은 정확히 $z_N \in G$일 때이다.

$\Omega = F \cup D \cup D' \cup E$는 $0$과 $1$을 원소로 갖는 입력 알파벳이다. 작업 단어의 알파벳을 $\Omega$로 한다. $a$, $s_0$, $s_1$, $u$는 원래의 정의역 밖에서 값을 $\varepsilon$으로 하여 $F$와 $D$를 $\Omega$로 늘린 정의역으로 넓힌다. PF (4)와 CL (6)에 의해 이들은 $\Omega^*$로 가는 $\mathsf{FP}$의 원소이고, $G$는 $\Omega^*$의 부분집합으로서도 $\mathsf{P}$에 속한다.

*한 걸음.* 단어 둘의 열 $(z, c)$를 생각하고 $Z = \{(x, (z, c)) : x \in A^*,\ z \in D^*,\ c \in \{1\}^*\}$로 둔다. $R^\circ$를 $c = \varepsilon$인 원소 전체라 하고, $Z - R^\circ$에서 함수 $g$를
$$
g(x, (z, c1)) = (\sigma^B(z), c)
$$
로 정한다. 값은 $D^* \times \{1\}^*$의 원소이다. $R^\circ$와 $g$가 다항 공간 걸음임을 보인다.
- $c = \varepsilon$의 판정과, $c$에서 마지막 글자를 지운 단어를 얻는 것은 IT (2)이고, IT (4)의 (ii)에 의해 다항 공간 걸음이다.
- $B \in \mathsf{PSPACE}$, $B \subseteq \Omega^*$이고 $u(z)$는 다항 공간 걸음으로 얻어지므로, IT (8)의 (i)에 의해 $u(z) \in B$는 다항 공간 걸음으로 판정된다.
- $s_1(z)$와 $s_0(z)$는 다항 공간 걸음으로 얻어진다. $u(z) \in B$이면 앞의 것, 아니면 뒤의 것으로 갈라지면 $\sigma^B(z)$를 다항 공간 걸음으로 얻는다.

두 단어를 얻어 $(z, c)$를 바꾸는 것은 IT (1)의 (v)이다.

*되풀이.* $(x, (z, c)) \in Z$에서 $g$를 $c = \varepsilon$이 될 때까지 되풀이하면, 꼭 $|c|$번 만에 $(\zeta, \varepsilon)$에 이른다. $\zeta$는 $z$에서 시작해 $\sigma^B$를 $|c|$번 한 단어이다. $Z$의 원소 가운데 $z$에서 시작해 $\sigma^B$를 $j$번 한 단어의 길이가 $0 \le j \le |c|$인 모든 $j$에서 $|c|$ 이하인 것 전체를 $Z_1$이라 하자. $Z_1$의 원소에서 시작하면 되풀이하는 동안 두 단어의 길이의 합이 늘 $2|c|$ 이하이고, 이것은 다항 상한 $2k + 2$의 $k = |x| + |z| + |c|$에서의 값보다 작다. IT (5)의 (ii)에 의해 이 되풀이는 $Z_1$ 위에서 다항 공간 걸음으로 실행된다. 걸음 수가 얼마인지는 묻지 않아도 된다.

*잇기.* $(x, w) \in A^* \times (F^*)^m$에 대하여, 단어 $m + 3$개의 열을 다음과 같이 차례로 바꾼다. $w$는 그대로 둔다.

| 단계 | $w$ 다음의 세 단어 |
|---|---|
| 처음 | $\varepsilon,\ \varepsilon,\ \varepsilon$ |
| 첫째 | $\varepsilon,\ a(x, w),\ 1^N$ |
| 둘째 | $\varepsilon,\ z_N,\ \varepsilon$ |
| 셋째 | $\chi_G(z_N),\ \varepsilon,\ \varepsilon$ |

첫째 단계에서 $1^N$은 $n$의 다항 상한만큼 $1$을 적은 단어이므로 BF (2)의 (iv)에 의해 $\mathsf{FP}$의 원소의 값이다. 둘째 단계는 뒤의 두 단어에 앞의 되풀이를 한 것이다. $0 \le j \le N$에서 $|z_j| \le N = |1^N|$이므로 $(x, (a(x, w), 1^N)) \in Z_1$이다. 셋째 단계에서는 $\chi_G \in \mathsf{FP}$를 쓴다. 세 단계가 모두 다항 공간 걸음이므로 이은 것도 그렇다.

이은 함수를 실행하는 프로그램은 $(x, (w, \varepsilon, \varepsilon, \varepsilon))$의 더미 배치에서 시작해 $(x, (w, \chi_G(z_N), \varepsilon, \varepsilon))$의 더미 배치로 멈춘다. 마지막 두 단어의 테이프는 처음과 끝에 비어 있으므로 빌리는 테이프로 볼 수 있다. 그러면 이 프로그램은 $(x, w)$에서 $\chi_G(z_N) = \chi_R(x, w)$를 얻는 프로그램이고, 칸의 상한은 그대로이다. $\Omega$의 글자를 모두 자료 글자로 갖는 프로그램은 $F$의 글자도 모두 자료 글자로 가지므로, 작업 단어의 알파벳을 $F$로 보아도 된다. 따라서 $R$은 $A^* \times (F^*)^m$ 위에서 다항 공간 걸음으로 판정된다.

**(2)** *(i)이면 (iii)이다.* $B \in \mathsf{PSPACE}$이고 $L \in \mathsf{NP}^B$라 하자. $L \subseteq A^*$인 입력 알파벳 $A$와 $\mathsf{P}^B$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$, 수 $C$, $d$가 있어, $p(n) = Cn^d + C$로 둘 때 $x \in L$인 것은 정확히 $|y| \le p(|x|)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다. $q(n) = (C + 1)n^d + (C + 1)$로 두면 모든 수 $n$에서 $q(n) \ge p(n) + 1$이다.

$t \in \{0, 1\}^*$에서 끝에 이어진 $0$을 모두 지우고 마지막 글자를 지운 단어를 $e(t)$라 하자. BF (3)의 (iv)와 BF (1)의 (ii), CL (1)에 의해 $e \in \mathsf{FP}$이다. $R'(x, t)$를 "$t$에 $1$이 나오고 $|e(t)| \le p(|x|)$이며 $R(x, e(t))$이다"로 정한다. 앞의 두 조건은 BF (1)의 (iv), BF (2)의 (iv), BF (4)의 (i)과 CL (4)에 의해 $\mathsf{P}$에 속하고, $R$은 $F = \{0, 1\}$, $m = 1$인 (1)에 의해 다항 공간 걸음으로 판정된다. $e(t)$를 대입하고 세 조건을 묶으면 $R'$도 다항 공간 걸음으로 판정된다.

$x \in L$인 것은 정확히 $|t| = q(|x|)$이고 $R'(x, t)$인 $t \in \{0, 1\}^*$가 있을 때이다. $|y| \le p(|x|)$이고 $R(x, y)$이면 $q(|x|) - |y| - 1 \ge 0$이므로 $t = y 1 0^{q(|x|) - |y| - 1}$이 있고, $|t| = q(|x|)$, $e(t) = y$이다. 거꾸로 $R'(x, t)$이면 $y = e(t)$로 둔다. 따라서 $m = 0$인 IT (8)의 (ii)에 의해 $L$은 $A^*$ 위에서 다항 공간 걸음으로 판정되고, IT (4)의 (iii)에 의해 $L \in \mathsf{PSPACE}$이다.

*(iii)이면 (ii)이다.* OM (6)의 (iii)에 의해 $\mathsf{P}^B$에 속하는 언어는 $\mathsf{NP}^B$에 속한다.

*(ii)이면 (i)이다.* OM (6)의 (v)에 의해 $B \in \mathsf{P}^B$이다.

**(3)** $L \in \mathsf{PSPACE}$이고 $L \subseteq A^*$라 하자. PSPACE 어려움의 정의에 의해 $A$ 위의 언어 $L$이 $E$ 위의 언어 $B$로 다항 시간에 환원된다. OM (6)의 (v)에 의해 $L \in \mathsf{P}^B$이다.

**(4)** $L \in \mathsf{P}^B$이면 OM (6)의 (iii)에 의해 $L \in \mathsf{NP}^B$이다. $B \in \mathsf{PSPACE}$이므로 $L \in \mathsf{NP}^B$이면 (2)에 의해 $L \in \mathsf{PSPACE}$이다. $B$가 PSPACE 어려움이므로 $L \in \mathsf{PSPACE}$이면 (3)에 의해 $L \in \mathsf{P}^B$이다.

**(5)** 세 언어는 [[tqbf-is-pspace-complete|TQBF 의 PSPACE 완전성]]의 (6)에 의해 각각 $G_{\mathrm{Q}}$, $G_{\mathrm{Q}}$, $\{0, 1\}$ 위의 언어로서 PSPACE 완전이다. (4)를 쓴다.
:::

## 예시와 반례

:::example[되풀이의 두 단어를 따라가기]
$B \subseteq \{0, 1\}^*$가 $\mathsf{PSPACE}$에 속하고 $L = \{x \in \{0, 1\}^* : xx \in B\}$라 합시다. 글자 $\mathtt{+}$, $\mathtt{-}$는 정수 $5$, $6$입니다. $D = \{0, 1, \mathtt{+}, \mathtt{-}\}$, $a(x) = x$, $\pi(n) = n + 1$, $G = \{\mathtt{+}\}$로 둡니다. $z \in \{0, 1\}^*$이면 $u(z) = zz$, $s_1(z) = \mathtt{+}$, $s_0(z) = \mathtt{-}$이고, 다른 $z$에서는 $u(z) = \varepsilon$, $s_1(z) = s_0(z) = z$입니다. 이것은 $L$의 신탁 되풀이입니다.

$x = 01$이고 $0101 \in B$라 합시다. $N = 3$이고, 증명 (1)의 두 단어 $(z, c)$는 다음과 같이 바뀝니다.

| 되풀이한 횟수 | $z$ | $c$ |
|---|---|---|
| $0$ | $01$ | $111$ |
| $1$ | $\mathtt{+}$ | $11$ |
| $2$ | $\mathtt{+}$ | $1$ |
| $3$ | $\mathtt{+}$ | $\varepsilon$ |

첫 번째 되풀이에서 신탁에 묻는 대신 $0101 \in B$인지를 직접 계산합니다. 그 계산에 쓴 칸은 비워서 돌려줍니다. 두 번째와 세 번째 되풀이에서도 $\varepsilon \in B$인지를 계산하지만, 답이 어느 쪽이든 $z$는 그대로입니다.
:::

:::example[많은 물음을 물음 하나로]
$B = \varphi(\mathrm{TQBF}) \subseteq \{0, 1\}^*$라 하고, $x \in \{0, 1\}^*$ 가운데 $|y| \le |x| + 1$이고 $xy \in B$인 $y \in \{0, 1\}^*$가 있는 것 전체를 $L$이라 합시다. [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (6)의 (ii)와 (v)에 의해 관계 "$xy \in B$"는 $\mathsf{P}^B$에 속하므로, $C = d = 1$로 $L \in \mathsf{NP}^B$입니다.

정의대로 하나씩 물으면 $|x| = 20$일 때 $y$의 후보가 $2^{22} - 1 = 4194303$개입니다. 그런데 (4)에 의해 $L \in \mathsf{P}^B$입니다. 증명을 따라가면 물음은 한 번이면 됩니다. 후보를 모두 확인하는 다항 공간의 계산이 있고, 그 계산이 수용하는지를 묻는 단어 하나를 환원이 다항 시간에 만들어 줍니다. 신탁은 그 단어가 $B$에 속하는지를 한 걸음에 답합니다. 많은 물음을 빨리 묻는 것이 아니라, 물음 전체를 다른 물음 하나로 바꾸는 것입니다.
:::

:::counterexample[신탁이 다항 공간 밖에 있으면]
(4)에서 $B \in \mathsf{PSPACE}$라는 조건이 빠지면, $\mathsf{P}^B$에 속하는 언어가 $\mathsf{PSPACE}$에 속하는 언어와 같다는 결론은 (2)에 의해 성립하지 않습니다. 그런 $B$를 하나 봅시다. [[space-hierarchy-theorem|공간 위계 정리]]의 공간 대각 언어에서 $S(n) = 2^n$으로 둔 것을 $B$라 합시다. $B \notin \mathsf{PSPACE}$임을 보이겠습니다.

$c \ge 1$이고 $K$, $l_0$이 수라 합시다. $k = 3K + c + 5 + l_0$, $l = 2^k$으로 둡니다. $k \ge 5$이면 $k^2 < 2^k$입니다. $25 < 32$이고, $k \ge 5$에서 성립하면 $2k + 1 < 5k \le k^2$이므로 $(k + 1)^2 < 2k^2 < 2^{k+1}$이어서 [[mathematical-induction|귀납법]]으로 나옵니다. 또 $3K \le 2^{3K}$이고 $l \ge k \ge l_0$입니다. $k - c - 1 \ge 3K$이므로 $3K + k(c + 1) \le k^2$이고, 지수법칙([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1))에 의해
$$
\begin{aligned}
K(l + l^c + 1) &\le 3K \cdot l^{c+1} \\
&\le 2^{3K + k(c+1)} \\
&\le 2^{k^2} \le 2^l = S(l)
\end{aligned}
$$
입니다. 공간 위계 정리의 (1)에 의해 모든 $c \ge 1$에서 $B \notin \operatorname{DSPACE}(n^c)$이므로 $B \notin \mathsf{PSPACE}$입니다. 그런데 [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (6)의 (v)에 의해 $B \in \mathsf{P}^B$이므로, $B$ 자신이 $\mathsf{P}^B$에 속하고 $\mathsf{PSPACE}$에 속하지 않는 언어입니다. $\mathsf{P}^B$와 $\mathsf{NP}^B$의 언어가 서로 다른지는 이것만으로 알 수 없습니다.
:::

:::counterexample[묻는 단어가 길면]
증명 (1)은 묻는 단어의 길이가 다항식 이하라는 것을 씁니다. 신탁 기계가 $2^n$걸음을 할 수 있다면 길이가 $2^n$에 가까운 단어도 물을 수 있습니다. $C, d \ge 1$이고 $B$를 $Cn^d + C$칸 안에 결정하는 기계가 있을 때, 그 기계로 그런 물음의 답을 직접 계산하면, 상한은 $C(2^n)^d + C$칸이 되어 $n$의 다항식이 아닙니다. 다항 시간이라는 제한이 단어의 길이를 묶어 두기 때문에 이 방법이 통합니다.
:::

## 확인 질문

:::check[TQBF 를 신탁으로 써도 다항 시간에 풀리는 언어가 하나도 늘지 않는다는 것이 증명되면, 무엇이 따라 나올까요?]
$\mathsf{P} = \mathsf{PSPACE}$가 따라 나옵니다. $B = \mathrm{TQBF}$이면 $\mathsf{P}^B$에 속하는 언어가 $\mathsf{PSPACE}$에 속하는 언어와 같기 때문입니다. 거꾸로 $\mathsf{P} = \mathsf{PSPACE}$이면 $\mathsf{P}^B$에 속하는 언어는 모두 $\mathsf{P}$에 속합니다. $\mathsf{P} = \mathsf{PSPACE}$인지는 알려지지 않았으므로, 이 신탁이 정말로 도움이 되는지도 알려지지 않았습니다.
:::

:::check[PSPACE 완전인 언어 B 를 신탁으로 쓸 때, 언어 L 이 NP^B 에 속하면 L 의 여집합도 NP^B 에 속할까요?]
그렇습니다. $L \subseteq A^*$라 하면 (4)에 의해 $L \in \mathsf{P}^B$이고, [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (6)의 (ii)에 의해 $A^* - L \in \mathsf{P}^B$입니다. 다시 (4)에 의해 $A^* - L \in \mathsf{NP}^B$입니다. 신탁이 없을 때 $\mathsf{NP} = \mathsf{coNP}$인지는 알려지지 않았습니다([[class-np|증명서와 NP]]).
:::

:::check[신탁이 없는 튜링 기계에 대해 P 와 NP 가 같다는 결론을 (4)에서 얻으려면 무엇이 더 필요할까요?]
PSPACE 완전인 $B$ 하나가 $\mathsf{P}$에 속한다는 것이 있으면 충분합니다. 그러면 [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (6)의 (iv)에 의해 신탁을 떼어도 두 모임이 그대로이므로 $\mathsf{P} = \mathsf{NP}$입니다. (4)만으로는 신탁을 뗄 수 없습니다. 신탁이 한 걸음에 해 주던 일을 다항 시간에 할 수 있는지 모르기 때문입니다.
:::
