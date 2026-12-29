---
title: 이머만–셀렙체니 정리
title_en: The Immerman–Szelepcsényi Theorem
aliases: [이머먼–셀렙체니 정리, NL = coNL, coNL, 귀납적 세기, inductive counting, Immerman-Szelepcsenyi theorem, closure of NL under complement]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: NL 은 여집합에 대하여 닫혀 있다. 처음 배치에서 정해진 걸음 안에 갈 수 있는 배치의 수를 비결정적으로 정확히 세어 나가면, 그 수를 써서 수용하는 배치에 갈 수 없다는 것도 확인할 수 있다. 따라서 NL 과 coNL 은 같다.
requires: [reachability-is-nl-complete, multihead-programs, log-space-reduction, space-complexity-classes, codes-of-graphs-and-reachability, time-and-space-of-a-turing-machine, formal-language, number-of-elements-is-unique, mathematical-induction]
proof: full
sources:
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:30987–31054 (정리, 보조정리 둘, 증명), 31076–31124 (풀이 예), 31244–31247, 31268–31271, 31273–31278, 31297–31300 (연습문제)"
    checked: original
    note: "출처는 그래프의 도달 문제의 여집합이 NL 에 속함을 보이고 환원으로 옮긴다. 이 항목은 머리 프로그램의 배치에서 바로 센다. 걸음 수마다 다시 세는 방법은 같다. 예시 '네 꼭짓점에서 세기'는 꼭짓점 다섯 개의 그래프에서 같은 세기를 하는 출처의 풀이 예, 연습문제와 같은 발상이다. 반례 '수가 틀리면 틀린 답이 나온다'는 확인한 개수가 모자라도 통과시키면 어떤 답이 나오는지 묻는 출처의 연습문제와 같은 발상이다. NP 와 coNP 에 대하여 무엇이 남는지는 출처의 마지막 연습문제에서도 묻는다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/LogSpace/Complement.lean:53 (coNL), 74 (compl_mem_NL), 88 (NL_eq_coNL); Complexity/Foundations/Relation/InductiveCounting.lean (reachableWithin_succ, IsRoundList.mem_iff, exists_isRoundList); Complexity/Computability/Complexity/Problems/STCON/Completeness.lean:101 (compl_logSpaceComplete)"
    checked: original
    note: "형식적 증명. 센 수로 확인한 목록이 정확하다는 것과 그런 목록이 있다는 것을 두 정리로 나누는 것이 이 항목의 (1)의 (i), (ii)와 같다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:679–691 (진술)"
    checked: original
    note: "f 가 log 이상일 때의 NSPACE(f) 에 대한 진술만 있고 증명은 없다. 이 항목은 NL 만 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{NL}$은 [[space-complexity-classes|공간 복잡도 모임]]의 것이고, 비결정적 머리 프로그램, 선택 단어, 묶음과 그 값, 수용한다는 것은 [[multihead-programs|머리 프로그램]]의 것이다. 배치의 번호, $K_{\mathcal{P}}(x)$, $\rightsquigarrow_x$, NL 완전은 [[reachability-is-nl-complete|도달 문제의 NL 완전성]], $\mathrm{REACH}$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이다. 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 여집합 $A^* - L$은 [[formal-language|언어와 언어의 연산]], 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**$\mathsf{coNL}$.** 언어 $L$에 대하여 $L \subseteq A^*$이고 $A^* - L \in \mathsf{NL}$인 입력 알파벳 $A$가 있을 때 $L \in \mathsf{coNL}$이라 한다.

**$i$걸음 안에 가는 번호.** $\mathcal{P}$가 $A$ 위의 비결정적 머리 프로그램이고 상태의 집합이 $\{0, 1, \dots, g - 1\}$($g \ge 2$), 처음 상태가 $0$이라 하자. $x \in A^*$와 수 $i$에 대하여, $j_0 = 0$, $j_h = j$이고 $1 \le t \le h$이면 $j_{t-1} \rightsquigarrow_x j_t$인 열 $j_0, \dots, j_h$가 어떤 $h \le i$에 대하여 있는 번호 $j$ 전체의 집합을 $\mathcal{R}_i(x)$로 쓴다. $\mathcal{R}_i(x) \subseteq \{0, 1, \dots, K_{\mathcal{P}}(x) - 1\}$이다.

다음이 성립한다.

1. (세기) $R \ge g + k$이고 $k$가 $\mathcal{P}$의 변수의 개수라 하자. 길이가 $R$인 묶음 $W$와 출구 둘 "성공", "실패"를 가진 $A$ 위의 비결정적 머리 프로그램 $\mathcal{N}$이 있어, 모든 $x \in A^*$에서 모든 변수가 $0$인 배치에서 시작하면 다음이 성립한다.
   - (i) (틀린 답은 없다) 성공으로 끝나는 모든 선택 단어에서, 끝날 때 $\overline{W} = |\mathcal{R}_{K_{\mathcal{P}}(x)}(x)|$이다.
   - (ii) (답이 있다) 성공으로 끝나는 선택 단어가 있다.
2. (여집합) $L \in \mathsf{NL}$이고 $L \subseteq A^*$이면 $A^* - L \in \mathsf{NL}$이다.
3. $\mathsf{NL} = \mathsf{coNL}$이다.
4. $\{0, 1, \#\}^* - \mathrm{REACH}$는 $\{0, 1, \#\}$ 위의 언어로서 NL 완전이다.
:::

:::english
$\mathsf{NL}$ is as in "space complexity classes", and nondeterministic multihead programs, choice words, blocks and their values, and accepting are as in "multihead programs". Numbers of configurations, $K_{\mathcal{P}}(x)$, $\rightsquigarrow_x$ and NL-completeness are as in "reachability is NL-complete", and $\mathrm{REACH}$ as in "codes of graphs and reachability". Numbers and input alphabets are as in "time and space of a Turing machine", the complement $A^* - L$ as in "languages and operations on languages", and the number of elements $|X|$ as in "number of elements".

**$\mathsf{coNL}$.** For a language $L$, we write $L \in \mathsf{coNL}$ if there is an input alphabet $A$ with $L \subseteq A^*$ and $A^* - L \in \mathsf{NL}$.

**Numbers reached within $i$ steps.** Let $\mathcal{P}$ be a nondeterministic multihead program over $A$ with set of states $\{0, 1, \dots, g - 1\}$ ($g \ge 2$) and initial state $0$. For $x \in A^*$ and a number $i$, let $\mathcal{R}_i(x)$ be the set of all numbers $j$ for which there is, for some $h \le i$, a sequence $j_0, \dots, j_h$ with $j_0 = 0$, $j_h = j$ and $j_{t-1} \rightsquigarrow_x j_t$ for $1 \le t \le h$. Then $\mathcal{R}_i(x) \subseteq \{0, 1, \dots, K_{\mathcal{P}}(x) - 1\}$.

The following hold.

1. (Counting) Let $R \ge g + k$, where $k$ is the number of variables of $\mathcal{P}$. There is a nondeterministic multihead program $\mathcal{N}$ over $A$, with a block $W$ of length $R$ and two exits "success" and "failure", such that for all $x \in A^*$ the following hold when it is started with all variables $0$.
   - (i) (No wrong answer) For every choice word ending at success, $\overline{W} = |\mathcal{R}_{K_{\mathcal{P}}(x)}(x)|$ at the end.
   - (ii) (There is an answer) There is a choice word ending at success.
2. (Complement) If $L \in \mathsf{NL}$ and $L \subseteq A^*$, then $A^* - L \in \mathsf{NL}$.
3. $\mathsf{NL} = \mathsf{coNL}$.
4. $\{0, 1, \#\}^* - \mathrm{REACH}$, as a language over $\{0, 1, \#\}$, is NL-complete.
:::

## 직관

어떤 방에 갈 수 있다는 것은 쉽게 보여 줄 수 있습니다. 길을 하나 따라가 보이면 됩니다. 갈 수 없다는 것은 어떻게 보여 줄까요? 길 하나가 막혔다고 해서 다른 길도 막혔다는 뜻은 아닙니다. 모든 길을 적어 보일 메모지도 없습니다.

그런데 갈 수 있는 방이 정확히 $17$개라는 것을 이미 알고 있다고 합시다. 그러면 할 일이 생깁니다. 갈 수 있는 방 $17$개를 하나씩 대고, 방마다 길을 따라가 보입니다. 서로 다른 방 $17$개를 모두 보였는데 그 가운데 문제의 방이 없다면, 그 방에는 갈 수 없습니다. 방의 이름을 번호 순서로 대면 이미 댄 방을 적어 둘 필요도 없습니다. 지금 번호와 지금까지 확인한 방의 수만 들고 있으면 됩니다.

남은 일은 $17$이라는 수를 얻는 것입니다. 이것을 걸음 수를 늘려 가며 합니다. $0$걸음 안에 갈 수 있는 방은 처음 방 하나입니다. $i$걸음 안에 갈 수 있는 방의 수 $r$을 알면, 방 $v$마다 "$i$걸음 안에 갈 수 있는 방 $r$개를 모두 대고, 그 가운데 $v$와 같거나 $v$로 한 걸음에 가는 것이 있는가"를 봅니다. 모두 댔다는 것을 수 $r$로 확인하므로, "없다"는 답도 믿을 수 있습니다. 이렇게 해서 $i + 1$걸음 안에 갈 수 있는 방의 수를 얻고, $r$은 잊습니다.

비결정적 프로그램에서 "센다"는 말은 조심해야 합니다. 잘못 고르면 갈 수 있는 방을 빠뜨릴 수 있습니다. 그럴 때는 수가 맞지 않으므로 실패로 끝납니다. 그래서 두 가지를 따로 보여야 합니다. 실패하지 않고 끝난 선택은 언제나 맞는 수를 준다는 것과, 실패하지 않는 선택이 실제로 있다는 것입니다. 앞의 것만 있으면 언제나 실패하는 프로그램도 통과하고, 뒤의 것만 있으면 틀린 수를 내는 프로그램도 통과합니다.

비결정적인 시간에서는 이런 정리가 알려져 있지 않습니다. $\mathsf{NP} = \mathsf{coNP}$인지는 모릅니다.

## 증명

:::idea
$i$걸음 안에 가는 번호의 수를 알면 그 번호를 모두 대었는지 확인할 수 있다. 이것으로 $i + 1$걸음 안에 가는 번호의 수를 센다. 끝까지 센 뒤 마지막으로 한 번 더 모두 대며 수용하는 배치가 없는지 본다.
:::

:::hint
서로 다른 원소를 $|X|$개 확인했고 모두 $X$의 원소이면 $X$ 전체를 확인한 것이다.
:::

:::hint
번호 $u = 0, 1, 2, \dots$를 차례로 보며, 걸음으로 확인하거나 건너뛴다. 건너뛰는 데에는 아무 확인도 하지 않는다.
:::

:::hint
고르는 대로 끝난 결과가 옳다는 것과, 끝까지 가는 고르기가 있다는 것을 나누어 증명한다.
:::

:::proof
[[multihead-programs|머리 프로그램]]의 번호는 "MP", [[reachability-is-nl-complete|도달 문제의 NL 완전성]]의 번호는 "RC"를 붙여 인용한다. 부품은 MP (2)로 잇고, 묶음은 모두 길이가 $R$이며 셈은 MP (3)으로 한다. $x \in A^*$를 정하고 $K = K_{\mathcal{P}}(x)$, $\mathcal{R}_i = \mathcal{R}_i(x)$로 쓴다. RC (1)의 (ii)에 의해 $K < (|x| + 2)^R$이므로 $K$ 이하의 수는 모두 묶음의 값이 된다. 먼저 묶음 하나를 $K$로 만들어 두고 바꾸지 않는다.

*집합 $\mathcal{R}_i$.* $\mathcal{R}_0 = \{0\}$이고, 정의에 의해 $\mathcal{R}_i \subseteq \mathcal{R}_{i+1}$이다. 또

(가) $0 \le v < K$일 때 $v \in \mathcal{R}_{i+1}$인 것은 정확히, $u = v$이거나 $u \rightsquigarrow_x v$인 $u \in \mathcal{R}_i$가 있을 때이다.

길이 $h \le i + 1$인 열의 마지막을 떼면($h \ge 1$일 때) $\mathcal{R}_i$의 원소에서 끝나는 열이고, $h = 0$이면 $v = 0 \in \mathcal{R}_i$이다. 거꾸로 $\mathcal{R}_i$의 원소 $u$에서 끝나는 열에 $v$를 붙이거나, $u = v$이면 그대로 둔다.

*걸어서 확인하기.* 묶음 $U$, $I$의 값 $u < K$, $i \le K$에 대하여 다음 부품을 $\operatorname{Walk}$라 하자. 묶음 $G$와 $H$를 $0$으로 한다. $\overline{H} \ne i$인 동안 다음을 한다. 묶음 $V'$을 $0$으로 하고 "$1$ 늘린다"와 "그만둔다" 가운데 고르는 일을 그만둘 때까지 되풀이한다. 늘린 값이 $K$가 되면 실패로 끝난다. 그만두면 $\overline{G} = \overline{V'}$이거나 $\overline{G} \rightsquigarrow_x \overline{V'}$인지 RC (1)의 (ii)로 본다. 아니면 실패로 끝나고, 맞으면 $\overline{G}$를 $\overline{V'}$으로 하고 $\overline{H}$를 $1$ 늘린다. $\overline{H} = i$가 되면, $\overline{G} = u$이면 성공으로, 아니면 실패로 끝난다.

(나) $\operatorname{Walk}$는 모든 선택에서 유한 번 만에 끝난다. 성공으로 끝나는 선택이 있는 것은 정확히 $u \in \mathcal{R}_i$일 때이다. $U$와 $I$는 바뀌지 않는다.

고르는 일은 값이 $K$에 이르기 전에 끝나고 바깥의 되풀이는 $i$번이므로 끝난다. $\overline{H} = h$일 때 $\overline{G} \in \mathcal{R}_h$임이 (가)에서 $h$에 대한 [[mathematical-induction|귀납법]]으로 나온다. 따라서 성공하면 $u \in \mathcal{R}_i$이다. 거꾸로 $u \in \mathcal{R}_i$이면 길이 $h \le i$인 열 $j_0, \dots, j_h = u$가 있다. $j_1, \dots, j_h$를 차례로 고르고 그 뒤에는 $u$를 $i - h$번 고르면 성공한다.

*모두 대기.* 묶음 $I$, $W$의 값이 $i \le K$, $r \le K$라 하자. 다음 부품을 $\operatorname{Scan}$이라 하자. 묶음 $E$를 $0$으로 하고, $\overline{U} = 0, 1, \dots, K - 1$의 차례로 다음을 한다. "건너뛴다"와 "확인한다" 가운데 하나를 고른다. 확인한다를 골랐으면 $\operatorname{Walk}$를 하고, 실패하면 $\operatorname{Scan}$도 실패로 끝난다. 성공하면 $\overline{E}$를 $1$ 늘리고, 이 $\overline{U}$에 대하여 정해 둔 결정적인 일을 한다. 모두 마치고 $\overline{E} = r$이면 성공으로, 아니면 실패로 끝난다. 여기서 "정해 둔 결정적인 일"은 늘 끝나고 $U$, $I$, $W$, $E$와 $K$를 담은 묶음을 바꾸지 않는 부품이다. $\overline{E} \le K$이므로 넘치지 않는다.

(다) $r = |\mathcal{R}_i|$라 하자. $\operatorname{Scan}$이 성공으로 끝나는 모든 선택에서, 확인에 성공한 $\overline{U}$ 전체의 집합은 정확히 $\mathcal{R}_i$이다.

확인에 성공한 번호의 집합을 $X$라 하자. (나)에 의해 $X \subseteq \mathcal{R}_i$이다. $\overline{U}$는 번호마다 한 번씩만 나오므로 끝날 때 $\overline{E} = |X|$이다. 성공으로 끝났으므로 $|X| = r = |\mathcal{R}_i|$이고, $\mathcal{R}_i$가 유한집합이므로 $X = \mathcal{R}_i$이다. $X \ne \mathcal{R}_i$이면 $|X| < |\mathcal{R}_i|$이기 때문이다.

(라) $r = |\mathcal{R}_i|$이면 $\operatorname{Scan}$이 성공으로 끝나는 선택이 있다.

$\overline{U} \in \mathcal{R}_i$일 때 확인한다를, 아닐 때 건너뛴다를 고르고, 확인할 때는 (나)의 성공하는 선택을 따른다. 정해 둔 일은 결정적이고 늘 끝난다. 끝날 때 $\overline{E} = |\mathcal{R}_i| = r$이다.

**(1)** $\mathcal{N}$은 다음과 같다. $\overline{W}$를 $1$로 하고, $\overline{I} = 0, 1, \dots, K - 1$의 차례로 다음 *한 바퀴*를 한다. 묶음 $W'$을 $0$으로 한다. 묶음 $V$의 값 $v = 0, 1, \dots, K - 1$의 차례로, 표시를 지우고 $\operatorname{Scan}$을 하는데, 정해 둔 일은 "$\overline{U} = v$이거나 $\overline{U} \rightsquigarrow_x v$이면 표시한다"이다. 표시는 흐름표의 자리로 기억한다. $\operatorname{Scan}$이 실패하면 $\mathcal{N}$도 실패로 끝난다. 성공하고 표시가 있으면 $\overline{W'}$을 $1$ 늘린다. 모든 $v$를 마치면 $\overline{W}$를 $\overline{W'}$으로 한다. 모든 바퀴를 마치면 성공으로 끝난다. $\overline{W'} \le K$이므로 넘치지 않는다.

(i) 성공으로 끝나는 선택 하나를 따라가자. $\overline{I} = i$인 바퀴를 시작할 때 $\overline{W} = |\mathcal{R}_i|$임을 $i$에 대한 귀납법으로 보인다. $i = 0$이면 $|\mathcal{R}_0| = 1$이다. $i$에서 성립한다고 하자. $\mathcal{N}$이 성공했으므로 이 바퀴의 $\operatorname{Scan}$은 모두 성공했다. (다)에 의해 $v$마다 확인에 성공한 $\overline{U}$ 전체는 $\mathcal{R}_i$이고, (가)에 의해 표시가 있는 것은 정확히 $v \in \mathcal{R}_{i+1}$일 때이다. 따라서 바퀴를 마칠 때 $\overline{W} = |\mathcal{R}_{i+1}|$이다. 마지막 바퀴 $i = K - 1$을 마치면 $\overline{W} = |\mathcal{R}_K|$이다.

(ii) 바퀴마다, 그리고 $v$마다 (라)의 선택을 따라간다. $\overline{W} = |\mathcal{R}_i|$이면 (라)에 의해 그 바퀴의 $\operatorname{Scan}$을 모두 성공으로 끝낼 수 있고, (i)의 논증에 의해 다음 바퀴를 시작할 때 $\overline{W} = |\mathcal{R}_{i+1}|$이다. 바퀴는 $K$개이고 $v$는 바퀴마다 $K$개이므로, 이 선택들을 차례로 이은 선택 단어로 $\mathcal{N}$이 성공으로 끝난다.

**(2)** MP (5)에 의해 $A$ 위의 언어 $L$을 수용하는 비결정적 머리 프로그램 $\mathcal{P}$가 있다. 상태의 이름을 바꾸어 상태의 집합을 $\{0, \dots, g - 1\}$, 처음 상태를 $0$으로 한다. $q_+ \ne q_-$이므로 $g \ge 2$이다. RC (1)의 (i)에 의해, $x \in L$인 것은 정확히 상태가 $q_+$인 배치의 번호가 어떤 $\mathcal{R}_i$에 속할 때이다. 번호는 $K$개뿐이므로 $\mathcal{R}_K$만 보면 된다. 번호 $0, \dots, K - 1$을 꼭짓점으로, $\rightsquigarrow_x$를 화살표로 하는 유향그래프에서 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (ii)에 의해 도달할 수 있는 꼭짓점에는 길이 $K - 1$ 이하의 걸음으로 가기 때문이다.

다음 프로그램이 $A^* - L$을 수용한다. $\mathcal{N}$을 하고 실패하면 거부한다. 성공하면 $\overline{I}$를 $K$로 하고 $\operatorname{Scan}$을 한 번 더 하는데, 정해 둔 일은 "번호가 $\overline{U}$인 배치의 상태가 $q_+$이면 표시한다"이다(RC (1)의 (ii)). $\operatorname{Scan}$이 실패하거나 표시가 있으면 거부하고, 성공하고 표시가 없으면 수용한다.

수용하는 선택이 있으면, (1)의 (i)에 의해 마지막 $\operatorname{Scan}$을 시작할 때 $\overline{W} = |\mathcal{R}_K|$이고, (다)에 의해 확인한 번호 전체가 $\mathcal{R}_K$이다. 표시가 없으므로 $\mathcal{R}_K$에는 상태가 $q_+$인 배치의 번호가 없고 $x \notin L$이다. 거꾸로 $x \notin L$이면 (1)의 (ii)의 선택 뒤에 (라)의 선택을 이으면 $\operatorname{Scan}$이 성공하고, 확인한 번호는 모두 $\mathcal{R}_K$의 원소이므로 표시가 없어 수용한다. MP (5)에 의해 $A^* - L \in \mathsf{NL}$이다.

**(3)** $L \in \mathsf{NL}$이고 $L \subseteq A^*$이면 (2)에 의해 $A^* - L \in \mathsf{NL}$이므로 $L \in \mathsf{coNL}$이다. $L \in \mathsf{coNL}$이면 $L \subseteq A^*$이고 $A^* - L \in \mathsf{NL}$인 $A$가 있고, (2)를 $A^* - L$에 쓰면 $L = A^* - (A^* - L) \in \mathsf{NL}$이다.

**(4)** $J = \{0, 1, \#\}^* - \mathrm{REACH}$라 하자. RC (2)와 (2)에 의해 $J \in \mathsf{NL}$이다. $L \in \mathsf{NL}$, $L \subseteq A^*$이면 (2)에 의해 $A^* - L \in \mathsf{NL}$이고, RC (3)에 의해 $A^* - L \le_{\mathrm{L}} \mathrm{REACH}$이다. [[log-space-reduction|로그 공간 환원]]의 (6)의 (ii)에 의해 $L \le_{\mathrm{L}} J$이다.
:::

## 예시와 반례

:::example[네 꼭짓점에서 세기]
번호가 $0, 1, 2, 3$이고 $0 \rightsquigarrow 1$, $1 \rightsquigarrow 2$, $3 \rightsquigarrow 2$뿐이라고 합시다. $\mathcal{R}_0 = \{0\}$이고 $r = 1$입니다. 첫 바퀴에서 $v = 1$을 볼 때 확인에 성공하는 번호는 $0$뿐이고 $0 \rightsquigarrow 1$이므로 표시합니다. $v = 3$에서는 표시가 없습니다. 그래서 $|\mathcal{R}_1| = 2$입니다. 다음 바퀴에서 $|\mathcal{R}_2| = 3$이고 그 뒤로는 늘 $3$입니다. 마지막에 번호 셋 $0, 1, 2$를 확인하고 나면 $3$에는 갈 수 없다는 것을 압니다.
:::

:::example[잘못 고르면 실패한다]
위의 예에서 $r = 2$인 바퀴에 번호 $1$을 건너뛰었다고 합시다. 확인한 것은 $0$ 하나이고 $\overline{E} = 1 \ne 2$이므로 실패로 끝납니다. 반대로 갈 수 없는 번호 $3$을 확인하겠다고 고르면 어떤 걸음으로도 $3$에 이르지 못해 $\operatorname{Walk}$가 실패합니다. 빠뜨리는 것은 수가, 거짓으로 넣는 것은 걸음이 막습니다.
:::

:::counterexample[수용하는 출구와 거부하는 출구를 맞바꾸는 것으로는 안 된다]
비결정적 머리 프로그램 $\mathcal{P}$에서 $q_+$와 $q_-$를 맞바꾸면 $A^* - L$을 수용한다고 생각하기 쉽습니다. 첫 걸음에 $\delta_0$이면 $q_+$로, $\delta_1$이면 $q_-$로 가는 프로그램은 모든 단어를 수용합니다. 맞바꾼 것도 모든 단어를 수용합니다. 그러나 $A^*$의 여집합은 공집합입니다. 한 선택이 거부했다는 것은 모든 선택이 거부한다는 뜻이 아닙니다.
:::

:::counterexample[수가 틀리면 틀린 답이 나온다]
(다)에서 $r = |\mathcal{R}_i|$라는 가정을 뺄 수 없습니다. 첫 예에서 $i = 1$인데 $r = 1$이라고 잘못 알고 있으면, 번호 $0$만 확인하고 $1$을 건너뛴 선택도 성공으로 끝납니다. 그러면 $v = 2$에 표시가 없어 $2 \in \mathcal{R}_2$를 놓칩니다. 그래서 (1)의 (i)은 앞 바퀴의 수가 정확하다는 것을 귀납법으로 이어 갑니다.
:::

## 확인 질문

:::check[지나간 바퀴의 수를 모두 적어 두지 않아도 되는 까닭은 무엇일까요?]
$|\mathcal{R}_{i+1}|$을 세는 데에는 $|\mathcal{R}_i|$만 필요하기 때문입니다. 앞의 수들까지 적으면 수가 $K$개 필요하고, 묶음의 개수가 입력에 따라 늘어나야 합니다. 증명에서는 $W$와 $W'$ 두 묶음만 쓰고 바퀴가 끝날 때마다 $W'$을 $W$로 옮깁니다.
:::

:::check[같은 방법으로 NP 가 여집합에 닫혀 있다는 것도 증명할 수 있을까요?]
이 증명으로는 안 됩니다. 다항 시간 비결정적 기계의 배치는 테이프에 적힌 단어까지 포함하므로 그 개수가 $n$의 지수함수만큼 될 수 있습니다. 배치의 번호를 하나씩 모두 보는 되풀이가 다항 시간 안에 끝나지 않습니다. $\mathsf{NL}$에서는 시간을 세지 않고, 번호가 묶음에 들어가기만 하면 됩니다. $\mathsf{NP} = \mathsf{coNP}$인지는 알려지지 않았습니다.
:::
