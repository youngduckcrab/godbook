---
title: 문맥자유가 아닌 언어
title_en: Languages That Are Not Context-Free
aliases: [복사 언어, 문맥자유가 아닌 언어의 예, non-context-free languages, copy language]
kind: theorem
field: computer-science
msc: ["68Q45"]
level: undergrad
summary: 세 글자의 개수가 같은 단어, 두 수를 엇갈려 견주는 단어, 같은 단어를 두 번 쓴 단어, 길이가 제곱수인 단어의 언어는 문맥자유언어가 아니다. 네 가지 모두 펌핑 보조정리로 증명한다.
requires: [pumping-lemma-for-context-free-languages, intersection-with-a-regular-language, operations-on-context-free-languages, context-free-grammar, formal-language, string-of-symbols, kleenes-theorem, regular-expression, deterministic-finite-automaton]
proof: full
sources:
  - ref: moore-automata-languages-grammars
    loc: "§10, p.22–23 (세 글자의 개수가 같은 언어); Exercise 48, Exercise 49, p.23; Exercise 43, p.21"
    checked: original
    note: "출처는 세 글자의 개수가 같은 단어 전체의 언어를 정규언어와의 교집합으로 (1)의 언어로 바꾼 뒤 펌핑 보조정리를 쓰고, (2)와 (3)의 언어는 연습문제로 낸다. Exercise 49 의 힌트는 정규언어와의 교집합으로 (3)을 (2)로 돌리라는 것이다. 이 항목은 (2)와 (3)을 같은 단어 하나로 한꺼번에 증명하고, 힌트의 방법은 예시 '$ww$를 정규언어로 걸러 내기'에 적는다. Exercise 48 은 Exercise 44 의 길이 조건이 필요하다고 적고, 반례 '길이의 조건을 쓰지 않으면'이 그 까닭이다. 예시 '안에 들어 있는 두 쌍'은 문맥자유언어가 엇갈린 관계는 다루지 못하고 안에 든 관계는 다룬다는 p.23 의 말과 같은 내용이다. 마지막 확인 질문의 언어는 출처의 첫 언어이다. (4)는 한 글자 위의 문맥자유언어가 정규언어라는 Exercise 43 에서도 얻을 수 있다."
  - ref: afp-formal-languages
    loc: "AnBnCn_not_CFL.thy:225 (anbncn_not_cfl)"
    checked: original
    note: "(1)에 해당한다. 출처도 펌핑 보조정리를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 무작위 문법에서 정규형과 교집합의 구성을 셈해 맞추고 펌핑의 경우 나누기를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
문맥자유언어는 [[context-free-grammar|문맥자유문법]]의 것이고, $a^n$과 단어의 길이는 [[formal-language|언어와 언어의 연산]]의 것이다. $\Sigma$가 알파벳이고 $a, b, c$가 $\Sigma$의 서로 다른 글자라 하자. (2)와 (3)에서는 $c$가, (4)에서는 $b$와 $c$가 없어도 된다. 다음 언어는 모두 문맥자유언어가 아니다.

1. $\{a^n b^n c^n : n \ge 0\}$
2. $\{a^m b^n a^m b^n : m, n \ge 0\}$
3. $\{ww : w \in \{a, b\}^*\}$
4. $\{a^{n^2} : n \ge 0\}$
:::

:::english
Context-free languages are as in "context-free grammar"; $a^n$ and the length of a word are as in "languages and operations on languages". Let $\Sigma$ be an alphabet and let $a, b, c$ be distinct letters of $\Sigma$. In (2) and (3) the letter $c$ is not needed, and in (4) neither $b$ nor $c$ is. None of the following languages is context-free.

1. $\{a^n b^n c^n : n \ge 0\}$
2. $\{a^m b^n a^m b^n : m, n \ge 0\}$
3. $\{ww : w \in \{a, b\}^*\}$
4. $\{a^{n^2} : n \ge 0\}$
:::

## 직관

문맥자유문법은 변수의 왼쪽과 오른쪽을 함께 늘릴 수 있으므로 두 가지 양을 짝지을 수 있습니다. $a^n b^n$이 그렇습니다. 세 가지 양을 한꺼번에 맞추려면 세 곳을 함께 늘려야 하는데, 펌핑 보조정리에서 늘어나는 곳은 두 군데뿐입니다.

두 가지 양씩 두 쌍을 맞추는 것은 어떨까요? $a^m b^n b^n a^m$처럼 한 쌍이 다른 쌍의 안에 들어 있으면 괜찮습니다. 안쪽 쌍을 다 만든 변수를 바깥쪽 쌍이 감싸면 되기 때문입니다. 그러나 $a^m b^n a^m b^n$처럼 엇갈려 있으면 안 됩니다. 펌핑 보조정리의 두 조각은 길이 $p$ 이하인 구간 안에 함께 있어야 하는데, 짝이 되는 두 덩어리 사이에는 긴 덩어리가 하나 끼어 있어서 두 조각이 닿지 않습니다. 같은 단어를 두 번 쓴 $ww$에서도 첫 글자끼리, 둘째 글자끼리 짝이 엇갈립니다.

## 증명

:::idea
문맥자유라고 하고 상수 $p$를 얻는다. 길이가 $p$인 덩어리를 이어 붙인 단어를 고르면 $vxy$가 많아야 이웃한 두 덩어리에만 닿으므로, 나머지 덩어리는 그대로 남는다.
:::

:::hint
(2)와 (3)은 $a^pb^pa^pb^p$에서 $i = 0$으로 둔다. 남은 단어가 $ss$ 꼴이라고 하고, $s$가 어떤 글자로 시작하고 끝나는지를 앞쪽 것과 뒤쪽 것에서 견주라.
:::

:::hint
(4)는 이웃한 두 제곱수 $p^2$과 $(p+1)^2$ 사이의 간격이 $2p + 1$임을 쓴다.
:::

:::proof
각 언어 $L$이 문맥자유라고 하고 [[pumping-lemma-for-context-free-languages|문맥자유언어의 펌핑 보조정리]]의 (2)의 상수 $p \ge 1$을 잡는다. $w \in L$이고 $|w| \ge p$일 때 그 보조정리가 주는 조각을 $w = uvxyz$로 쓰고, $d = |vy|$라 하자. $1 \le d \le |vxy| \le p$이다.

**(1)** $w = a^pb^pc^p$로 둔다. $w$의 부분단어에 $a$와 $c$가 모두 나오면 그 사이의 $b^p$가 들어 있어 길이가 $p + 2$ 이상이다. 따라서 $vxy$에는 $a$가 없거나 $c$가 없다. $uxz$에서는 $vy$에 나온 글자만 줄어든다. $vy$에 $a$가 없다면 $|uxz|_a = p$인데 $|uxz| = 3p - d < 3p$이고, $c$가 없다면 $|uxz|_c = p$인데 역시 $|uxz| < 3p$이다. $a^nb^nc^n$ 꼴의 단어는 길이가 $a$의 개수의 세 배이고 $c$의 개수의 세 배이므로 $uxz \notin L$이다. 모순이다.

**(2), (3)** $L$이 (2)나 (3)의 언어라 하고 $w = a^pb^pa^pb^p$로 둔다. $w$는 두 언어에 모두 든다. 두 언어의 단어는 모두 $ss$ 꼴이므로($a^mb^na^mb^n = (a^mb^n)(a^mb^n)$), $w' = uxz$가 어떤 $s \in \{a, b\}^*$에서도 $ss$가 아님을 보이면 된다. $w' = ss$라 하자. $|w'| = 4p - d$이므로 $d$는 짝수이고 $d \ge 2$이며 $|s| = 2p - \tfrac{d}{2}$이다. $d \le p$이므로 $p \le |s| < 2p$이다. $w$의 네 덩어리를 차례로 첫째에서 넷째 덩어리라 하자. $|vxy| \le p$이고 덩어리의 길이가 $p$이므로 $vxy$는 이웃한 두 덩어리로 된 구간 안에 있다. 다음 셋 가운데 하나이다.

- 첫째와 둘째 덩어리 안에 있을 때: $w' = a^eb^fa^pb^p$이고 $e + f = 2p - d$이다. 뒤쪽 $s$는 $w'$의 끝부분이고 길이가 $1$ 이상이므로 $b$로 끝난다. 앞쪽 $s$는 $w'$의 앞부분이고 그 길이가
  $$
  \begin{aligned}
  2p - d &< 2p - \tfrac{d}{2} \\
  &< (2p - d) + p
  \end{aligned}
  $$
  이므로 $a^eb^f$를 지나 셋째 덩어리 $a^p$ 안에서 끝난다. 곧 $a$로 끝난다. 모순이다.
- 셋째와 넷째 덩어리 안에 있을 때: $w' = a^pb^pa^eb^f$이고 $e + f = 2p - d$이다. 앞쪽 $s$는 $a$로 시작한다. 뒤쪽 $s$는 길이가 $2p - d$보다 크고 $(2p - d) + p$보다 작은 끝부분이므로 둘째 덩어리 $b^p$ 안에서 시작한다. 곧 $b$로 시작한다. 모순이다.
- 둘째와 셋째 덩어리 안에 있을 때: $w' = a^pb^ea^fb^p$이다. $|s| \ge p$이므로 앞쪽 $s$에서 $s$의 첫 $p$개의 글자는 모두 $a$이고, 뒤쪽 $s$에서 $s$의 마지막 $p$개의 글자는 모두 $b$이다. $|s| < 2p$이므로 $s$의 $p$번째 글자는 첫 $p$개에도, 마지막 $p$개에도 든다. 모순이다.

첫째 경우의 부등식에서 둘째는 $\tfrac{d}{2} < p$에서 나온다.

**(4)** $w = a^{p^2}$으로 둔다. $|w| = p^2 \ge p$이다. $uv^2xy^2z = a^{p^2 + d}$이고
$$
\begin{aligned}
p^2 < p^2 + d &\le p^2 + p \\
&< (p + 1)^2
\end{aligned}
$$
이다. $p^2$과 $(p + 1)^2$ 사이에는 제곱수가 없으므로 $uv^2xy^2z \notin L$이다. 모순이다.
:::

## 예시와 반례

:::example[$ww$를 정규언어로 걸러 내기]
(3)은 (2)에서 바로 얻을 수도 있습니다. $R = \{a\}^{\star}\{b\}^{\star}\{a\}^{\star}\{b\}^{\star}$는 [[kleenes-theorem|클레이니 정리]]의 (1)에 의해 정규언어이고
$$
\begin{aligned}
&\{ww : w \in \{a, b\}^*\} \cap R \\
&\quad = \{a^mb^na^mb^n : m, n \ge 0\}
\end{aligned}
$$
입니다. $\supseteq$는 분명합니다. $\subseteq$를 봅시다. $ww \in R$이면 $ww$에서 $ba$가 나오는 자리는 많아야 하나입니다. $w$ 안에 $ba$가 있으면 $ww$에는 둘 이상이므로 $w$에는 $ba$가 없고, $w = a^mb^n$ 꼴입니다. (3)의 언어가 문맥자유라면 [[intersection-with-a-regular-language|문맥자유언어와 정규언어의 교집합]]의 (3)에 의해 (2)의 언어도 문맥자유가 되어 모순입니다.
:::

:::example[안에 들어 있는 두 쌍]
$\{a^mb^nc^na^m : m, n \ge 0\}$은 문맥자유언어입니다. $S \to aSa \mid T$, $T \to bTc \mid \varepsilon$이 만듭니다. 바깥쪽 $a$의 쌍을 $S$가 만들고 안쪽의 쌍을 $T$가 만듭니다. (2)의 언어와 견주면, 쌍이 둘이라는 것이 아니라 엇갈린다는 것이 문제임을 알 수 있습니다. 마찬가지로 단어와 그것을 뒤집은 것을 이어 쓴 언어는 $S \to aSa \mid bSb \mid \varepsilon$이 만드는 문맥자유언어입니다.
:::

:::counterexample[펌핑 보조정리로는 가려지지 않는 언어]
글자가 $a, b, c, d$일 때
$$
\begin{aligned}
K = \{&a^ib^jc^kd^l : i, j, k, l \ge 0, \\
&i = 0 \text{이거나 } j = k = l\}
\end{aligned}
$$
라 합시다. $K$는 펌핑 보조정리의 조건을 $p = 1$로 만족합니다. $w \in K$, $w \ne \varepsilon$의 첫 글자를 $v$로, $w$의 나머지를 $z$로 두고 $u = x = y = \varepsilon$으로 둡니다. $w$가 $a$로 시작하면 $a$의 개수만 바뀌고 $j = k = l$은 그대로입니다. $a$로 시작하지 않으면 $i = 0$이고, 첫 글자를 되풀이하거나 지워도 여전히 $a$가 없는 $b^jc^kd^l$ 꼴입니다.

그런데 $K$는 문맥자유가 아닙니다. $\{a\}\{b\}^{\star}\{c\}^{\star}\{d\}^{\star}$는 [[kleenes-theorem|클레이니 정리]]의 (1)에 의해 정규언어이고, $K$와의 교집합은 $\{ab^nc^nd^n : n \ge 0\}$입니다. $a$를 $\varepsilon$으로, $b, c, d$를 차례로 $a, b, c$로 보내는 준동형을 쓰면 $\{a^nb^nc^n : n \ge 0\}$이 됩니다. $K$가 문맥자유라면 교집합도, [[operations-on-context-free-languages|준동형의 상]]도 문맥자유이므로 (1)에 모순입니다.
:::

:::counterexample[길이의 조건을 쓰지 않으면]
$w = a^pb^pa^pb^p$를 $v$가 첫째 덩어리에, $y$가 셋째 덩어리에 있게 나누면 두 덩어리를 같은 개수씩 늘릴 수 있어서 $uv^ixy^iz$가 모두 (2)의 언어에 듭니다. 이런 나누기에서는 $vxy$에 $b^p$가 통째로 들어 있어 $|vxy| > p$입니다. (2)와 (3)의 증명에는 $|vxy| \le p$가 꼭 필요합니다.
:::

## 확인 질문

:::check[(1) 에서 n 을 1 이상으로 제한한 언어도 문맥자유가 아닐까요?]
그렇습니다. 문맥자유라면 유한 언어 $\{\varepsilon\}$과의 합집합도 문맥자유인데, 그 합집합이 (1)의 언어입니다.
:::

:::check[a, b, c 가 같은 횟수로 나오는 단어 전체의 언어는 문맥자유일까요?]
아닙니다. 정규언어 $\{a\}^{\star}\{b\}^{\star}\{c\}^{\star}$와의 교집합이 (1)의 언어입니다. 처음 언어가 문맥자유라면 교집합도 문맥자유여야 합니다. 두 글자의 개수만 같게 한 언어는 문맥자유이므로 여기서도 셋과 둘이 갈립니다.
:::
